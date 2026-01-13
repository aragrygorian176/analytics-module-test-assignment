import express from "express";
import analyticsRoutes from "./routes/analytics.routes";

const app = express();
app.use(express.json());

app.use("/api/analytics", analyticsRoutes);

export default app;
