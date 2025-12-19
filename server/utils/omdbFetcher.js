import axios from "axios";

export const fetchMovieFromOMDB = async (imdbID) => {
  const { data } = await axios.get("https://www.omdbapi.com/", {
    params: {
      apikey: process.env.OMDB_API_KEY,
      i: imdbID,
      plot: "full"
    }
  });

  return {
    title: data.Title,
    description: data.Plot,
    rating: Number(data.imdbRating),
    releaseDate: new Date(data.Released),
    duration: parseInt(data.Runtime),
    imdbID: data.imdbID
  };
};
