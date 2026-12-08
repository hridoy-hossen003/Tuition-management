import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import httpStatus from "http-status";
import config from "../config";

type TRole = "GUARDIAN" | "TUTOR" | "ADMIN";

export const auth = (...role: TRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
      const token = req.cookies.accessToken;
      
    if (!token) {
      res.status(httpStatus.UNAUTHORIZED).json({
        success: false,
        statusCode: httpStatus.UNAUTHORIZED,
        message: "You are not authorized",
      });
      return;
    }

    try {
      const decoded = jwt.verify(
        token,
        config.JWT_ACCESS_SECRET as string,
      ) as JwtPayload;

      req.user = decoded;

      if (role.length && !role.includes(decoded.role)) {
        res.status(httpStatus.FORBIDDEN).json({
          success: false,
          statusCode: httpStatus.FORBIDDEN,
          message: "You do not have permission to access this",
        });
        return;
      }

      next();
    } catch (error) {
      res.status(httpStatus.UNAUTHORIZED).json({
        success: false,
        statusCode: httpStatus.UNAUTHORIZED,
        message: "Invalid or expired token",
      });
    }
  };
};
