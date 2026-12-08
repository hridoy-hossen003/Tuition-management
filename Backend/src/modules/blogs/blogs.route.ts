import { Router } from "express";
import { blogController } from "./blogs.controller";

const router = Router()
router.post("/blogs" , blogController.createBlogs)
router.get("/blogs" , blogController.getBlogs)
router.get("/blogs/:id" , blogController.getSingleBlog)

export const blogRouter = router