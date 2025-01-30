import express, { Request, Response } from "express";

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  const healthcheck = {
    uptime: process.uptime(),
    message: "Pharma Server Active",
    timestamp: Date.now(),
  };
  try {
    res.send(healthcheck);
  } catch (error: any) {
    healthcheck.message = error;
    res.status(503).send();
  }
});

export default router;
