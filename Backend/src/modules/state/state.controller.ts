import httpStatus from "http-status";
import { stateService } from "./state.service";
import { Request, Response } from "express";
const getStates = async (req: Request, res: Response) => {
  try {
      const data = await stateService.getStateDB();

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "offers are fetch successfully",
      data: data,
    });
  } catch (error: any) {
    res.status(httpStatus.BAD_REQUEST).json({
      success: true,
      statusCode: httpStatus.BAD_REQUEST,
      message: error.message,
    });
  }
};

export const stateConteroller = {
    getStates
}