import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { TextField, Button, Paper, Divider } from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export default function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({
    title: "",
    description: "",
    rating: "",
    releaseDate: "",
    duration: "",
    poster: ""
  });

  const [newPoster, setNewPoster] = useState(null);
  const [preview, setPreview] = useState(null);

  // 🔄 Fetch movie
  useEffect(() => {
    api.get(`/api/movies/${id}`).then((res) => {
      setMovie(res.data);

      // show existing poster as preview
      if (res.data.poster) {
        setPreview(`${BACKEND_URL}${res.data.poster}`);
      }
    });
  }, [id]);

  // 📷 Image select
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setNewPoster(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", movie.title);
      formData.append("description", movie.description);
      formData.append("rating", movie.rating);
      formData.append("releaseDate", movie.releaseDate);
      formData.append("duration", movie.duration);

      // ✅ only append poster if changed
      if (newPoster) {
        formData.append("poster", newPoster);
      }

      await api.put(`/api/movies/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      toast.success("Movie updated");
      navigate("/admin");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 px-4">
      <Paper className="p-8 rounded-xl border">
        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Edit Movie
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Update movie details and poster
          </p>
        </div>

        <Divider className="mb-6" />

        <form onSubmit={handleSubmit}>
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            value={movie.title}
            onChange={(e) =>
              setMovie({ ...movie, title: e.target.value })
            }
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            margin="normal"
            value={movie.description}
            onChange={(e) =>
              setMovie({ ...movie, description: e.target.value })
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label="Rating"
              margin="normal"
              value={movie.rating}
              onChange={(e) =>
                setMovie({ ...movie, rating: e.target.value })
              }
            />

            <TextField
              label="Duration (minutes)"
              margin="normal"
              value={movie.duration}
              onChange={(e) =>
                setMovie({ ...movie, duration: e.target.value })
              }
            />
          </div>

          <TextField
            type="date"
            label="Release Date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={movie.releaseDate?.slice(0, 10)}
            onChange={(e) =>
              setMovie({ ...movie, releaseDate: e.target.value })
            }
          />

          {/* POSTER UPLOAD */}
          <div className="mt-4">
            <label className="text-sm font-medium text-gray-700">
              Movie Poster
            </label>

            <div className="mt-2 flex items-center gap-4">
              <label className="cursor-pointer px-4 py-2 border rounded-md text-sm bg-gray-50 hover:bg-gray-100">
                Change Image
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </label>

              <span className="text-sm text-gray-500">
                {newPoster ? newPoster.name : "Current poster"}
              </span>
            </div>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 h-60 w-full object-cover rounded-lg border"
              />
            )}
          </div>

          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 4,
              backgroundColor: "#F5C518",
              color: "#000",
              fontWeight: "bold",
              py: 1.2,
              "&:hover": {
                backgroundColor: "#e6b800"
              }
            }}
          >
            Update Movie
          </Button>
        </form>
      </Paper>
    </div>
  );
}
