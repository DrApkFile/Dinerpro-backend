import express, { Request, Response } from "express";

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  const uptimeInSeconds = process.uptime();
  const hours = Math.floor(uptimeInSeconds / 3600);
  const minutes = Math.floor((uptimeInSeconds % 3600) / 60);

  const uptimeFormatted = `${hours}hrs ${minutes}min`;

  const healthcheck = {
    uptime: uptimeFormatted,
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
