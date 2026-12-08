import { Request, Response } from "express";
import httpStatus from "http-status";
import { authService } from "./auth.service";

const signUpUser = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const data = await authService.signUpUserDB(payload);
    console.log(payload);

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "User signUp successfully !!",
      data: data,
    });
  } catch (error: any) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      message: error.message,
    });
  }
};

const signInUser = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const { accessToken, refreshToken } =
      await authService.signInUserDB(payload);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      sameSite: "none",
      secure: false,
      maxAge: 1000 * 60 * 60 * 24,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "none",
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "User signIn successfully !!",
     
    });
  } catch (error: any) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      message: error.message,
    });
  }
};

export const authController = {
  signUpUser,
  signInUser,
};
