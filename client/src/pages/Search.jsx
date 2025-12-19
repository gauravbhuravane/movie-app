import React, { useState } from "react";
import {
  TextField,
  Button,
  Select,
  MenuItem,
  Paper
} from "@mui/material";
import axios from "axios";
import MovieGrid from "../components/movie/MovieGrid";
import Loader from "../components/common/Loader";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export default function Search() {
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState("title");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);

      const searchRes = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          s: query,
          type: "movie"
        }
      });

      let results = searchRes.data.Search || [];

      if (filterType === "description") {
        const detailedMovies = await Promise.all(
          results.map(async (movie) => {
            const detailRes = await axios.get(BASE_URL, {
              params: {
                apikey: API_KEY,
                i: movie.imdbID,
                plot: "full"
              }
            });
            return detailRes.data;
          })
        );

        results = detailedMovies.filter((movie) =>
          movie.Plot?.toLowerCase().includes(query.toLowerCase())
        );
      }

      setMovies(results);
    } catch (error) {
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Search Movies
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Find movies by name or description
        </p>
      </div>

      {/* SEARCH BAR */}
      <Paper className="p-4 mb-8 rounded-xl border">
        <div className="flex flex-col md:flex-row gap-4">
          <TextField
            label="Search movies"
            fullWidth
            size="small"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <Select
            size="small"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            sx={{ minWidth: 200 }}
          >
            <MenuItem value="title">Search by Name</MenuItem>
            <MenuItem value="description">
              Search by Description
            </MenuItem>
          </Select>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#F5C518",
              color: "#000",
              fontWeight: "bold",
              px: 4,
              "&:hover": {
                backgroundColor: "#e6b800"
              }
            }}
            onClick={handleSearch}
          >
            Search
          </Button>
        </div>
      </Paper>

      {/* LOADER */}
      {loading && <Loader />}

      {/* RESULTS */}
      {!loading && <MovieGrid movies={movies} />}
    </div>
  );
}
