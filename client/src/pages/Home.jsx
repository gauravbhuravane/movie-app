import React, { useEffect, useState } from "react";
import MovieGrid from "../components/movie/MovieGrid";
import Pagination from "../components/movie/Pagination";
import Loader from "../components/common/Loader";
import { Select, MenuItem } from "@mui/material";
import axios from "axios";
import api from "../services/api";
import { motion } from "framer-motion";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMovies = async (pageNumber) => {
    try {
      setLoading(true);

      const omdbRes = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          s: "movie",
          type: "movie",
          page: pageNumber,
        },
      });

      const omdbDetailedMovies = await Promise.all(
        (omdbRes.data.Search || []).map(async (movie) => {
          const detailRes = await axios.get(BASE_URL, {
            params: {
              apikey: API_KEY,
              i: movie.imdbID,
            },
          });
          return detailRes.data;
        })
      );

      const adminRes = await api.get("/api/movies");
      const adminMovies = adminRes.data || [];

      setMovies([...adminMovies, ...omdbDetailedMovies]);
    } catch (error) {
      console.error("Error fetching movies", error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(page);
  }, [page]);

  const sortedMovies = [...movies].sort((a, b) => {
    const titleA = a.title || a.Title || "";
    const titleB = b.title || b.Title || "";

    switch (sortBy) {
      case "name":
        return titleA.localeCompare(titleB);
      case "rating":
        return (b.rating ?? b.imdbRating ?? 0) - (a.rating ?? a.imdbRating ?? 0);
      case "date":
        return new Date(b.releaseDate || b.Year || 0) - new Date(a.releaseDate || a.Year || 0);
      case "duration":
        return (b.duration ?? parseInt(b.Runtime) ?? 0) - (a.duration ?? parseInt(a.Runtime) ?? 0);
      default:
        return 0;
    }
  });

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  if (loading) return <Loader />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Discover Movies
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Browse and manage movies with role-based access
            </p>
          </div>

          {/* SORT */}
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            displayEmpty
            size="small"
            sx={{
              minWidth: 160,
              backgroundColor: "#fff",
              borderRadius: "6px",
              ".MuiOutlinedInput-notchedOutline": {
                borderColor: "#ccc",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#F5C518",
              },
              ".MuiSvgIcon-root": {
                color: "#555",
              },
            }}
          >
            <MenuItem value="">Sort By</MenuItem>
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="rating">Rating</MenuItem>
            <MenuItem value="date">Release Date</MenuItem>
            <MenuItem value="duration">Duration</MenuItem>
          </Select>
        </div>

        {/* MOVIE GRID */}
        <MovieGrid movies={sortedMovies} />

        {/* PAGINATION */}
        <div className="flex justify-center mt-12">
          <Pagination page={page} count={10} onChange={handlePageChange} />
        </div>
      </div>
    </motion.div>
  );
}
