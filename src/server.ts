import { PORT } from "./config";
import express from "express";
import createExpressApp from "./app";
import http from "http";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const startServer = async () => {
  const app = express();

  await createExpressApp(app);

  try {
    await prisma.provider.findFirst();
    console.log("Database connection successful!");
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  }

  const server = http.createServer(app);

  server
    .listen(PORT, () =>
      console.log(`Starting Pharmanager backend on port ${PORT}...`)
    )
    .on("listening", () =>
      console.log(`Pharmanager backend running http://localhost:${PORT}`)
    )
    .on("error", (err) => {
      console.log(
        `An error occurred on Pharmanager backend, ${err}\nshutting down app..`
      );
      process.exit();
    });
};

startServer();
