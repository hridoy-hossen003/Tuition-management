import { Request, Response } from "express";
import { blogService } from "./blogs.service";
import httpStatus from "http-status";

const createBlogs = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const data = await blogService.createBlogsDB(payload);
    res.status(httpStatus.CREATED).json({
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Blog created successfully",
      data: data,
    });
  } catch (error :any) {
     res.status(httpStatus.BAD_REQUEST).json({
       success: true,
       statusCode: httpStatus.BAD_REQUEST,
       message: error.message,
     });
  }
};

const getBlogs = async (req: Request, res: Response) => {
     try {
       
       const data = await blogService.getBlogsDB();
       res.status(httpStatus.OK).json({
         success: true,
         statusCode: httpStatus.OK , 
         message: "Blogs are fetch successfully",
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

const getSingleBlog = async (req: Request, res: Response) => {
     try {
       const id = Number(req.params.id);
       const data = await blogService.getSingleBlogDB(id);
       res.status(httpStatus.OK).json({
         success: true,
         statusCode: httpStatus.OK,
         message: "Blog created successfully",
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


export const blogController = {
    createBlogs,
    getBlogs,
     getSingleBlog
}