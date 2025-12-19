import axios from "axios";


const API_KEY = import.meta.env.VITE_OMDB_API_KEY;


export const fetchTopMovies = async (page = 1) => {
const res = await axios.get(
`https://www.omdbapi.com/?apikey=${API_KEY}&s=movie&type=movie&page=${page}`
);
return res.data.Search || [];
};