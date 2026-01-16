import express, { Request, Response } from "express";

const app = express();

app.get("/api/test", (req: Request, res: Response) => {
  res.json({
    message: "API working",
    pid: process.pid
  });
});

export default app;
