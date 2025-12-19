import dotenv from "dotenv";
import { Worker } from "bullmq";
import IORedis from "ioredis";
import Movie from "../models/Movie.js";
import connectDB from "../config/db.js";
import mongoose from "mongoose";

mongoose.connection.once("open", () => {
  console.log("WORKER DB:", mongoose.connection.name);
});


// ✅ LOAD ENV VARIABLES (VERY IMPORTANT)
dotenv.config();

// ✅ CONNECT TO MONGODB
await connectDB();

const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null
});

console.log("🎬 Movie Worker starting...");

const movieWorker = new Worker(
  "movie-queue",
  async (job) => {
    console.log("📥 Processing job:", job.name, job.data);

    await Movie.create(job.data);
  },
  { connection }
);

movieWorker.on("completed", (job) => {
  console.log("✅ Movie inserted:", job.id);
});

movieWorker.on("failed", (job, err) => {
  console.error("❌ Movie insertion failed:", err);
});

console.log("🚀 Movie Worker is ready and waiting for jobs");
