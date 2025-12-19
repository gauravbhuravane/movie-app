import Movie from "../models/Movie.js";
import movieQueue from "../utils/movieQueue.js";

// ================= GET ALL MOVIES =================
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET MOVIE BY ID =================
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= ADD MOVIE (QUEUE + IMAGE) =================
export const addMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      rating,
      releaseDate,
      duration
    } = req.body;

    // ✅ Rating validation
    if (Number(rating) > 10) {
      return res.status(400).json({
        message: "Rating cannot be more than 10"
      });
    }

    const posterPath = req.file
      ? `/uploads/${req.file.filename}`
      : null;

    // ✅ Queue for lazy insertion
    await movieQueue.add("add-movie", {
      title,
      description,
      rating,
      releaseDate,
      duration,
      poster: posterPath
    });

    res.status(202).json({
      success: true,
      message: "Movie queued for lazy insertion"
    });
  } catch (error) {
    console.error("QUEUE ERROR 👉", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= UPDATE MOVIE =================
export const updateMovie = async (req, res) => {
  try {
    if (req.body.rating && Number(req.body.rating) > 10) {
      return res.status(400).json({
        message: "Rating cannot be more than 10"
      });
    }

    const updatedData = {
      ...req.body
    };

    if (req.file) {
      updatedData.poster = `/uploads/${req.file.filename}`;
    }

    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= DELETE MOVIE =================
export const deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Movie deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
