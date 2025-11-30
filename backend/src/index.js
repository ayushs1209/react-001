import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import { connectDB } from "./db/config.js";
import authRoutes from "./routes/authRouter.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

connectDB("mongodb://localhost:27017/");

const port = process.env.PORT || 3000;

app.use("/api/v1/auth", authRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
