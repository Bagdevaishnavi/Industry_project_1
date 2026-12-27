import { sendError } from "../utils/apiResponse.js";

// Role-based authorization guard.
// Must run AFTER authMiddleware (which sets req.user from the JWT).
// SECURITY FIX: the previous version only logged req.user and always
// called next(), so any authenticated user (not just admins) could hit
// every /api/admin/* route. This checks the actual role now.
const adminMiddleware = (req, res, next) => {
  console.log("USER FROM JWT:", req.user);

  if (!req.user) {
    return sendError(res, 401, "Access Denied");
  }

  if (req.user.role !== "admin" && req.user.role !== "subadmin") {
    return sendError(res, 403, "Forbidden: Admin access required");
  }

  next();
};
export default adminMiddleware;
