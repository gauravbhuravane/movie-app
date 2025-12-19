import React, { useState } from "react";
import api from "../../services/api";
import { TextField, Button, Paper, Divider } from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function AddMovie() {
  const navigate = useNavigate();

  const [movie, setMovie] = useState({
    title: "",
    description: "",
    rating: "",
    releaseDate: "",
    duration: ""
  });

  const [poster, setPoster] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleRatingChange = (e) => {
    const value = e.target.value;
    if (value === "" || (Number(value) >= 0 && Number(value) <= 10)) {
      setMovie({ ...movie, rating: value });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPoster(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (movie.rating > 10) {
      toast.error("Rating cannot be more than 10");
      return;
    }

    if (!poster) {
      toast.error("Please select a poster image");
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(movie).forEach(([key, value]) =>
        formData.append(key, value)
      );
      formData.append("poster", poster);

      await api.post("/api/movies", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      toast.success("Movie added successfully");
      navigate("/admin");
    } catch (error) {
      toast.error("Failed to add movie");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 px-4">
      <Paper className="p-8 rounded-xl border">
        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Add New Movie
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Enter movie details and upload a poster
          </p>
        </div>

        <Divider className="mb-6" />

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* TITLE */}
          <TextField
            label="Title"
            required
            fullWidth
            size="small"
            onChange={(e) =>
              setMovie({ ...movie, title: e.target.value })
            }
          />

          {/* DESCRIPTION */}
          <TextField
            label="Description"
            multiline
            rows={3}
            fullWidth
            size="small"
            onChange={(e) =>
              setMovie({ ...movie, description: e.target.value })
            }
          />

          {/* GRID FIELDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label="Rating (0–10)"
              type="number"
              size="small"
              value={movie.rating}
              inputProps={{ min: 0, max: 10, step: 0.1 }}
              onChange={handleRatingChange}
            />

            <TextField
              label="Duration (minutes)"
              type="number"
              size="small"
              onChange={(e) =>
                setMovie({ ...movie, duration: e.target.value })
              }
            />
          </div>

          <TextField
            type="date"
            label="Release Date"
            fullWidth
            size="small"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setMovie({ ...movie, releaseDate: e.target.value })
            }
          />

          {/* POSTER UPLOAD */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Movie Poster
            </label>

            <div className="mt-2 flex items-center gap-4">
              <label className="cursor-pointer px-4 py-2 border rounded-md text-sm bg-gray-50 hover:bg-gray-100">
                Choose Image
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </label>

              <span className="text-sm text-gray-500">
                {poster ? poster.name : "No file selected"}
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

          {/* BUTTON */}
          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 2,
              backgroundColor: "#F5C518",
              color: "#000",
              fontWeight: "bold",
              py: 1.2,
              "&:hover": { backgroundColor: "#e6b800" }
            }}
          >
            Add Movie
          </Button>
        </form>
      </Paper>
    </div>
  );
}
