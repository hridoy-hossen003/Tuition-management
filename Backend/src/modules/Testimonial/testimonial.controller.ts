import { Request, Response } from "express";
import httpStatus from "http-status";
import { testimonialService } from "./testimonial.service";

const testimonialCreate = async (req: Request, res: Response) => {
  try {
    const payload = req.body;

    const data = await testimonialService.testimonialCreateDB(payload);
    res.status(httpStatus.CREATED).json({
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Testimonial created successfully !!",
      data: data,
    });
  } catch (error: any) {
    res.status(httpStatus.BAD_REQUEST).json({
      success: false,
      statusCode: httpStatus.BAD_REQUEST,
      message: error.message,
    });
  }
};

const getTestimonial = async (req: Request, res: Response) => {
    try {
      
        const data = await testimonialService.getTestimonialDB();
        
    res.status(httpStatus.CREATED).json({
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Fetch testimonial successfully !!",
      data: data,
    });
  } catch (error: any) {
    res.status(httpStatus.BAD_REQUEST).json({
      success: false,
      statusCode: httpStatus.BAD_REQUEST,
      message: error.message,
    });
  }
};

export const testimonialController = {
  testimonialCreate,
  getTestimonial,
};
