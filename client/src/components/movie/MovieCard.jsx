import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box
} from "@mui/material";
import { motion } from "framer-motion";

import noPoster from "../../assets/no-poster.png";

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export default function MovieCard({ movie }) {
  /* ===== NORMALIZED FIELDS ===== */

  const title = movie.title || movie.Title || "Untitled";

  const year = movie.releaseDate
    ? new Date(movie.releaseDate).getFullYear()
    : movie.Year || "N/A";

  const rating =
    movie.rating !== undefined
      ? movie.rating
      : movie.imdbRating && movie.imdbRating !== "N/A"
      ? movie.imdbRating
      : "N/A";

  const duration =
    movie.duration
      ? `${movie.duration} min`
      : movie.Runtime && movie.Runtime !== "N/A"
      ? movie.Runtime
      : "N/A";

  /* ===== POSTER LOGIC ===== */

  let posterUrl = noPoster;

  if (movie.poster) {
    posterUrl = `${BACKEND_URL}${movie.poster}`;
  } else if (movie.Poster && movie.Poster !== "N/A") {
    posterUrl = movie.Poster;
  }

  /* ===== CARD UI (DEFINE FIRST) ===== */

  const CardContentUI = (
    <Card className="h-full flex flex-col rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">
      <CardMedia
        component="img"
        image={posterUrl}
        alt={title}
        sx={{ height: 360, objectFit: "cover" }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = noPoster;
        }}
      />

      <CardContent className="flex flex-col gap-2">
        <Typography
          variant="h6"
          className="font-semibold text-gray-900"
          noWrap
        >
          {title}
        </Typography>

        <Box className="flex justify-between text-sm text-gray-500">
          <span>{year}</span>
          <span>{duration}</span>
        </Box>

        <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded w-fit">
          ⭐ {rating}
        </span>
      </CardContent>
    </Card>
  );

  /* ===== RETURN ===== */

  return (
    <motion.div whileHover={{ y: -6 }} className="h-full">
      <Link
        to={`/movie/${movie.imdbID || movie._id}`}
        className="no-underline"
      >
        {CardContentUI}
      </Link>
    </motion.div>
  );
}
