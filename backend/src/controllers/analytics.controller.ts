import { Request, Response } from "express";
import { fetchAnalyticsSummary } from "../services/analytics.service";

export async function getSummary(req: Request, res: Response) {
  try {
    const { from, to } = req.query;
    if (!from || !to) {
      return res.status(400).json({ error: "from and to are required" });
    }
    const data = await fetchAnalyticsSummary(String(from), String(to));
    res.json(data);
  } catch {
    res.status(500).json({ error: "Internal server error" });
  }
}
