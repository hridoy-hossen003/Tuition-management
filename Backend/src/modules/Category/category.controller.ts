import { Request, Response } from "express";
import httpStatus  from "http-status"
import { categoryService } from "./category.service";

const getCategory = async(req : Request , res : Response) => {
    try {
        
        const data = await categoryService.getCategoryDB()

         res.status(httpStatus.CREATED).json({
           success: true,
           statusCode: httpStatus.CREATED,
           message: "Categories are fetch successfully",
           data: data,
         });
    } catch ( error : any ) {
         res.status(httpStatus.BAD_REQUEST).json({
           success: true,
           statusCode: httpStatus.BAD_REQUEST,
           message:error.message,
         });
    }
}

export const categroyController = {
    getCategory
}

