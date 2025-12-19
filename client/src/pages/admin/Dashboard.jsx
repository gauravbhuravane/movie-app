import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Button, Paper } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const [movies, setMovies] = useState([]);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchMovies = async () => {
    try {
      const { data } = await api.get("/api/movies");
      setMovies(data || []);
    } catch {
      toast.error("Failed to load movies");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this movie?")) return;

    try {
      await api.delete(`/api/movies/${id}`);
      toast.success("Movie deleted");
      fetchMovies();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage movies added to the platform
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="contained"
            component={Link}
            to="/admin/add"
            sx={{
              backgroundColor: "#F5C518",
              color: "#000",
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#e6b800" },
            }}
          >
            Add Movie
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* TABLE CARD */}
      <Paper className="rounded-xl overflow-hidden border">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-600">
                Title
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">
                Rating
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">
                Duration
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {movies.map((movie) => (
              <tr
                key={movie._id}
                className="border-b last:border-none hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  {movie.title}
                </td>
                <td className="px-4 py-3">
                  ⭐ {movie.rating}
                </td>
                <td className="px-4 py-3">
                  {movie.duration} min
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  <Button
                    size="small"
                    variant="outlined"
                    component={Link}
                    to={`/admin/edit/${movie._id}`}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    onClick={() => handleDelete(movie._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}

            {movies.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-10 text-gray-500"
                >
                  No movies added yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Paper>
    </div>
  );
}
