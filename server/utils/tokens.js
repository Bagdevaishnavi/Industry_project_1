import jwt from "jsonwebtoken";
import crypto from "crypto";

// Short-lived access token (sent to client, kept in memory / Authorization header)
export const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRE || "15m" }
  );
};

// Long-lived refresh token (stored ONLY in an httpOnly cookie)
export const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user._id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRE || "7d" }
  );
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};

// Options for the refresh-token cookie. httpOnly + sameSite=strict per the
// documented security requirements; `secure` is on in production only so
// local http development still works.
export const refreshCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
});

// Random token for email verification / password reset links.
// We store only the SHA-256 hash in the DB and email the raw token,
// so a DB leak alone can't be used to reset accounts.
export const generateRawAndHashedToken = () => {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");
  return { rawToken, hashedToken };
};

export const hashToken = (rawToken) => {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
};
