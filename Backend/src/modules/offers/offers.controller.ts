import { Request, Response } from "express";
import httpStatus from "http-status";
import { offerServie } from "./offers.service";

const getOffers = async (req: Request, res: Response) => {
  try {
    const data = await offerServie.getOffersDB();

    res.status(httpStatus.CREATED).json({
      success: true,
      statusCode: httpStatus.CREATED,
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

export const offersConterller = {
  getOffers,
};
