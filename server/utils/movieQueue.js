import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";
import Movie from "../models/Movie.js";

// Redis connection
const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null
});

// Queue
const movieQueue = new Queue("movie-queue", {
  connection
});

// Worker (CONSUMES JOBS)
new Worker(
  "movie-queue",
  async (job) => {
    const {
      title,
      description,
      rating,
      releaseDate,
      duration,
      poster
    } = job.data;

    // Save movie INCLUDING poster
    await Movie.create({
      title,
      description,
      rating,
      releaseDate,
      duration,
      poster
    });
  },
  { connection }
);

export default movieQueue;
