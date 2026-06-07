import { Router } from "express";
import { getOverview, toggleStar } from "./overview.controller";

export const overviewRouter = Router();

overviewRouter.get("/overview", getOverview);
overviewRouter.post("/overview/star", toggleStar);
