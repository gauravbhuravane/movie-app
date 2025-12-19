import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../components/common/Loader";
import api from "../services/api";

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [source, setSource] = useState(""); // "omdb" | "admin"

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // 🔹 OMDb movie
        if (id.startsWith("tt")) {
          const res = await axios.get(
            `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}`
          );
          setMovie(res.data);
          setSource("omdb");
        }
        // 🔹 Admin movie
        else {
          const res = await api.get(`/api/movies/${id}`);
          setMovie(res.data);
          setSource("admin");
        }
      } catch (error) {
        setMovie(null);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) return <Loader />;

  // OMDb error handling
  if (source === "omdb" && movie.Response === "False") {
    return (
      <div className="text-center mt-20 text-gray-500">
        Movie details not available
      </div>
    );
  }

  // 🔹 NORMALIZED FIELDS
  const title = movie.Title || movie.title;
  const year = movie.Year || new Date(movie.releaseDate).getFullYear();
  const rating = movie.imdbRating || movie.rating;
  const duration = movie.Runtime || `${movie.duration} min`;
  const plot = movie.Plot || movie.description;

  let poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : movie.poster
      ? `${BACKEND_URL}${movie.poster}`
      : "/no-poster.png";

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* POSTER */}
        <img
          src={poster}
          alt={title}
          className="w-full h-[420px] object-cover rounded-xl border"
        />

        {/* DETAILS */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {title}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
            <span><strong>Year:</strong> {year}</span>
            <span><strong>Rating:</strong> ⭐ {rating}</span>
            <span><strong>Duration:</strong> {duration}</span>
            {source === "omdb" && (
              <span><strong>Genre:</strong> {movie.Genre}</span>
            )}
          </div>

          <p className="text-gray-700 leading-relaxed">
            {plot}
          </p>
        </div>
      </div>
    </div>
  );
}
