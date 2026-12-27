import jwt from "jsonwebtoken";
import { sendError } from "../utils/apiResponse.js";

const authMiddleware = (req, res, next) => {
    try {

        console.log("========== AUTH DEBUG ==========");
        console.log("Authorization Header:", req.headers.authorization);

        const authHeader = req.headers.authorization;

        const token = authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : null;

        console.log("Token:", token);

        if (!token) {
            return sendError(res, 401, "Access Denied: No token provided");
        }

        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        console.log("Decoded:", decoded);

        req.user = decoded;

        next();

    } catch (error) {

        console.log("JWT ERROR:", error);

        if (error.name === "TokenExpiredError") {
            return sendError(res, 401, "Access token expired");
        }

        return sendError(res, 401, "Invalid token");
    }
};

export default authMiddleware;