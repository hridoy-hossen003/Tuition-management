import { Router } from "express";
import { jobController } from "./job.controller";
import { auth } from "../../middleware/auth";

const router = Router()
router.post("/jobs", auth("GUARDIAN"), jobController.createJobs);
router.get("/jobs", jobController.getAllJobs);
router.post("/jobs/:jobId/apply", auth("TUTOR"), jobController.applyForJob);
router.get("/jobs/locations", jobController.getJobLocations);

export const jobRouter = router