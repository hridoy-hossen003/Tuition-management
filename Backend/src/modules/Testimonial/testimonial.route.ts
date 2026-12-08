import { Router } from "express";
import { testimonialController } from "./testimonial.controller";

const router = Router()
router.post("/testimonials" , testimonialController.testimonialCreate);
router.get("/testimonials" , testimonialController.getTestimonial);

export const testimonialRouter = router