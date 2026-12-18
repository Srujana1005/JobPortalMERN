
import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "User not authenticated. Please login.",
        success: false,
      });
    }

    const decode = jwt.verify(token, process.env.SECRET_KEY);

    if (!decode.userId) {
      return res.status(401).json({
        message: "Invalid token payload.",
        success: false,
      });
    }

    req.id = decode.userId;

    next();

  } catch (error) {
    console.error("Authentication middleware error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token. Please login again.",
      success: false,
    });
  }
};

export default isAuthenticated;
