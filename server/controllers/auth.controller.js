import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { sendEmail } from "../services/email.service.js";
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    refreshCookieOptions,
    generateRawAndHashedToken,
    hashToken
} from "../utils/tokens.js";

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Issues access + refresh tokens for a user, sets the refresh token as an
// httpOnly cookie, and stores its hash on the user so it can be revoked.
const issueTokens = async (res, user) => {

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    console.log("Access Token:", accessToken);
    console.log("Refresh Token:", refreshToken);

    user.refreshTokenHash = hashToken(refreshToken);
    await user.save();

    res.cookie("refreshToken", refreshToken, refreshCookieOptions());

    console.log("Cookie Sent Successfully");

    return accessToken;
};

// ================= Register =================

export const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        throw new AppError("All fields are required", 400);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new AppError("User already exists", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { rawToken, hashedToken } = generateRawAndHashedToken();

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        emailVerificationTokenHash: hashedToken,
        emailVerificationExpire: Date.now() + 24 * 60 * 60 * 1000 // 24h
    });

    const verifyUrl = `${CLIENT_URL}/verify-email/${rawToken}`;

    await sendEmail({
        to: user.email,
        subject: "Verify your email",
        html: `<p>Hi ${user.name},</p><p>Please verify your email by clicking the link below:</p><a href="${verifyUrl}">${verifyUrl}</a><p>This link expires in 24 hours.</p>`
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    return sendSuccess(res, 201, "Registration successful. Please check your email to verify your account.", { user: safeUser });
});

// ================= Verify Email =================

export const verifyEmail = asyncHandler(async (req, res) => {
    const { token } = req.params;
    const hashedToken = hashToken(token);

    const user = await User.findOne({
        emailVerificationTokenHash: hashedToken,
        emailVerificationExpire: { $gt: Date.now() }
    }).select("+emailVerificationTokenHash +emailVerificationExpire");

    if (!user) {
        throw new AppError("Invalid or expired verification link", 400);
    }

    user.isVerified = true;
    user.emailVerificationTokenHash = undefined;
    user.emailVerificationExpire = undefined;
    await user.save();

    return sendSuccess(res, 200, "Email verified successfully. You can now log in.");
});

// ================= Login =================

export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new AppError("Email and Password are required", 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    if (user.isBlocked) {
        throw new AppError("Your account has been blocked", 403);
    }

    const checkPassword = await bcrypt.compare(password, user.password);

    if (!checkPassword) {
        throw new AppError("Invalid email or password", 401);
    }

    const accessToken = await issueTokens(res, user);

    const safeUser = user.toObject();
    delete safeUser.password;
    delete safeUser.refreshTokenHash;

    return sendSuccess(res, 200, "Login successful", { accessToken, user: safeUser });
});

// ================= Refresh Token =================
// Reads the httpOnly cookie, verifies it against the hash stored on the
// user (so a logged-out/rotated token can't be replayed), and issues a
// fresh access token. This replaces the previous stub that returned a
// static message and did no verification at all.

export const refreshToken = asyncHandler(async (req, res) => {
    const token = req.cookies?.refreshToken;

    if (!token) {
        throw new AppError("No refresh token provided", 401);
    }

    let decoded;
    try {
        decoded = verifyRefreshToken(token);
    } catch {
        throw new AppError("Invalid or expired refresh token", 401);
    }

    const user = await User.findById(decoded.id).select("+refreshTokenHash");

    if (!user || user.refreshTokenHash !== hashToken(token)) {
        throw new AppError("Refresh token has been revoked", 401);
    }

    const accessToken = await issueTokens(res, user);

    return sendSuccess(res, 200, "Token refreshed", { accessToken });
});

// ================= Logout =================

export const logout = asyncHandler(async (req, res) => {
    const token = req.cookies?.refreshToken;

    if (token) {
        try {
            const decoded = verifyRefreshToken(token);
            await User.findByIdAndUpdate(decoded.id, { $unset: { refreshTokenHash: 1 } });
        } catch {
            // token already invalid/expired — nothing to revoke
        }
    }

    res.clearCookie("refreshToken", { path: "/api/auth" });

    return sendSuccess(res, 200, "Logout successful");
});

// ================= Get Profile =================

export const getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
        throw new AppError("User not found", 404);
    }

    return sendSuccess(res, 200, "Profile fetched", { user });
});

// ================= Update Profile =================

export const updateProfile = asyncHandler(async (req, res) => {
    const { name } = req.body;

    const user = await User.findByIdAndUpdate(
        req.user.id,
        { name },
        { new: true, runValidators: true }
    ).select("-password");

    return sendSuccess(res, 200, "Profile updated successfully", { user });
});

// ================= Change Password =================

export const changePassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
        throw new AppError("All fields are required", 400);
    }

    const user = await User.findById(req.user.id);
    const checkPassword = await bcrypt.compare(oldPassword, user.password);

    if (!checkPassword) {
        throw new AppError("Old password is incorrect", 400);
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return sendSuccess(res, 200, "Password changed successfully");
});

// ================= Forgot Password =================
// SECURITY FIX: previously this endpoint did nothing but confirm the
// email exists. It now issues a single-use, time-limited, hashed reset
// token and emails the raw token as a link — the DB never stores the
// usable token, only its SHA-256 hash.

export const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        throw new AppError("Email is required", 400);
    }

    const user = await User.findOne({ email });

    // Always respond the same way whether or not the user exists,
    // so this endpoint can't be used to enumerate registered emails.
    if (!user) {
        return sendSuccess(res, 200, "If that email is registered, a reset link has been sent.");
    }

    const { rawToken, hashedToken } = generateRawAndHashedToken();

    user.resetPasswordTokenHash = hashedToken;
    user.resetPasswordExpire = Date.now() + 30 * 60 * 1000; // 30 minutes
    await user.save();

    const resetUrl = `${CLIENT_URL}/reset-password/${rawToken}`;

    await sendEmail({
        to: user.email,
        subject: "Reset your password",
        html: `<p>You requested a password reset.</p><p>Click the link below to set a new password (expires in 30 minutes):</p><a href="${resetUrl}">${resetUrl}</a><p>If you did not request this, you can ignore this email.</p>`
    });

    return sendSuccess(res, 200, "If that email is registered, a reset link has been sent.");
});

// ================= Reset Password =================
// SECURITY FIX: previously this accepted { email, newPassword } with NO
// proof of identity — anyone who knew a user's email could take over the
// account. Now it requires the raw token emailed above, matched against
// its stored hash and expiry.

export const resetPassword = asyncHandler(async (req, res) => {
    const { token } = req.params;
    const { newPassword } = req.body;

    if (!token || !newPassword) {
        throw new AppError("Token and new password are required", 400);
    }

    const hashedToken = hashToken(token);

    const user = await User.findOne({
        resetPasswordTokenHash: hashedToken,
        resetPasswordExpire: { $gt: Date.now() }
    }).select("+resetPasswordTokenHash +resetPasswordExpire");

    if (!user) {
        throw new AppError("Invalid or expired reset link", 400);
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordTokenHash = undefined;
    user.resetPasswordExpire = undefined;
    user.refreshTokenHash = undefined; // force re-login everywhere
    await user.save();

    return sendSuccess(res, 200, "Password reset successfully. Please log in.");
});
