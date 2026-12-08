import { Router } from "express";
import { stateConteroller } from "./state.controller";

const router = Router()
router.get("/stats" , stateConteroller.getStates);

export const stateRouter = router