import React from "react";
import MovieCard from "./MovieCard";
import { motion } from "framer-motion";

export default function MovieGrid({ movies = [] }) {
  // ✅ SAFETY CHECK
  if (!Array.isArray(movies) || movies.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-16 text-sm">
        No movies found
      </p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.imdbID || movie._id || `${movie.Title}-${index}`}
          movie={movie}
        />
      ))}
    </motion.div>
  );
}
