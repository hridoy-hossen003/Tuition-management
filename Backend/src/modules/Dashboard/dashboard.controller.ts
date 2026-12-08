import { Request, Response } from "express";
import httpStatus from "http-status";
import { dashboardService } from "./dashboard.service";

const getTutorDashboard = async (req: Request, res: Response) => {
  try {
    const tutorId = req.user!.id;
    const data = await dashboardService.getTutorDashboardDB(tutorId);

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Tutor dashboard data retrieved successfully !!",
      data,
    });
  } catch (error: any) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      message: error.message,
    });
  }
};

const getGuardianDashboard = async (req: Request, res: Response) => {
  try {
    const guardianId = req.user!.id;
    const data = await dashboardService.getGuardianDashboardDB(guardianId);

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Guardian dashboard data retrieved successfully !!",
      data,
    });
  } catch (error: any) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      message: error.message,
    });
  }
};

export const dashboardController = {
  getTutorDashboard,
  getGuardianDashboard,
};
