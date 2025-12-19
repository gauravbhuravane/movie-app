import React, { createContext, useContext, useState } from "react";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  // ✅ movies must ALWAYS be an array
  const [movies, setMovies] = useState([]);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  return (
    <MovieContext.Provider
      value={{
        movies,
        setMovies,
        page,
        setPage,
        search,
        setSearch,
        sort,
        setSort
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);
