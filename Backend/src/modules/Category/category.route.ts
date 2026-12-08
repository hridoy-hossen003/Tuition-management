import { Router } from "express";
import { categroyController } from "./category.controller";

const router = Router()

router.get("/categories" , categroyController.getCategory );

export const categoryRouter = router