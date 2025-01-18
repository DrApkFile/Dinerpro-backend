import { PORT } from "./config";
import express from "express";
import createExpressApp from "./app";
import http from "http";

const startServer = async () => {
  const app = express();

  await createExpressApp(app);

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
        `An error occured on Pharmanager backend, ${err}\nshutting down app..`
      );
      process.exit();
    });
};

startServer();
