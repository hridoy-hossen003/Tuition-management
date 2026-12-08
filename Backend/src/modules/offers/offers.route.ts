import { Router } from "express";
import { offersConterller } from "./offers.controller";

const router = Router()
router.get("/offers" , offersConterller.getOffers)

export const offersRouter = router