import express from "express";
import api_v1_router from "./routes/v1.router";

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT || 5424);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/v1/", api_v1_router);

export default app;
