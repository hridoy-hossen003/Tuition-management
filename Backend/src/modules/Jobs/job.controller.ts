import { Request, Response } from "express";
import httpStatus from "http-status";
import { jobService } from "./job.service";
import { JwtPayload } from "jsonwebtoken";

const createJobs = async (req : Request , res : Response) => {
    try {
        const guardianId = req?.user?.id;
       

        const data = await jobService.createJobsDB(req.body , guardianId)
      res.status(httpStatus.OK).json({
        success: true,
        statusCode: httpStatus.OK,
        message: "Job created successfully !!",
        data: data,
      });
    } catch (error: any) {
      res.status(httpStatus.BAD_REQUEST).json({
        success: false,
        statusCode: httpStatus.BAD_REQUEST,
        message: error.message,
      });
    }
}

const getAllJobs = async (req: Request, res: Response) => {
  try {
    const result = await jobService.getAllJobsDB(req.query);

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Jobs retrieved successfully !!",
      meta: result.meta,
      data: result.data,
    });
  } catch (error: any) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      message: error.message,
    });
  }
};

    
const applyForJob = async (req: Request, res: Response) => {
  try {
    const jobId = Number(req.params.jobId);
    const tutorId = req.user!.id;

    const data = await jobService.applyForJobsDB(jobId, tutorId);

    res.status(httpStatus.CREATED).json({
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Applied to job successfully !!",
      data: data 
    });
  } catch (error: any) {
    res.status(httpStatus.BAD_REQUEST).json({
      success: false,
      statusCode: httpStatus.BAD_REQUEST,
      message: error.message,
    });
  }
};

const getJobLocations = async (req: Request, res: Response) => {
  try {
    const data = await jobService.getJobLocationsDB();

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Job locations retrieved successfully !!",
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



export const jobController = {
  createJobs,
  getAllJobs,
  applyForJob,
  getJobLocations,
};