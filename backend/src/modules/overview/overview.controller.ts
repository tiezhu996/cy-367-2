import type { Request, Response } from "express";
import { OverviewService } from "./overview.service";

const service = new OverviewService();

export function getOverview(_request: Request, response: Response) {
  response.json(service.getOverview());
}

export function toggleStar(request: Request, response: Response) {
  const { key } = request.body;
  if (!key) {
    response.status(400).json({ error: "key is required" });
    return;
  }
  response.json(service.toggleStar(key));
}
