import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

    rating: {
      type: Number,
      min: 0,
      max: 10
    },

    releaseDate: {
      type: Date
    },

    duration: {
      type: Number
    },

    poster: {
      type: String   // ✅ THIS WAS MISSING
    }
  },
  {
    timestamps: true
  }
);

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;
