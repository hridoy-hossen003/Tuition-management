import express from "express";

import { dashboardController } from "./dashboard.controller";
import { auth } from "../../middleware/auth";

const router = express.Router();

router.get(
  "/dashboard/tutor",
  auth("TUTOR"),
  dashboardController.getTutorDashboard,
);

router.get(
  "/dashboard/guardian",
  auth("GUARDIAN"),
  dashboardController.getGuardianDashboard,
);

export const dashboardRouter = router;
