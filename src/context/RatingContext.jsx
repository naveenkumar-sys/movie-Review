import { createContext, useEffect, useState } from "react";
import {
  getByCategory,
  getByYear,
  getMovieById,
  getMovieByQuery,
  getPopularMovies,
} from "../services/movieApi";

export const MovieContext = createContext(null);

const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(false);
  const [year, setYear] = useState("");
  const [MovieDetails, setMovieDetails] = useState(null);
  const [ratings, setRatings] = useState({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Load ratings from localStorage
  useEffect(() => {
    const storedRatings = JSON.parse(localStorage.getItem("movieRatings"));
    if (storedRatings) {
      setRatings(storedRatings);
    }
  }, []);

  // Save ratings to localStorage
  useEffect(() => {
    localStorage.setItem("movieRatings", JSON.stringify(ratings));
  }, [ratings]);

  // Controlled update function
  const setMovieRating = (movieId, stars) => {
    setRatings((prev) => ({
      ...prev,
      [movieId]: stars,
    }));
  };
  //   console.log(ratings);

  // when anything change it reset page to one 
  useEffect(() => {
    setPage(1);
  }, [category, query, year]);

  // SINGLE EFFECT CONTROLS API
  useEffect(() => {
    let ignore = false;

    const fetchMovies = async () => {
      try {
        setLoading(true);

        let res;
        if (query.trim()) {
          res = await getMovieByQuery(query, page);
        } else if (year) {
          res = await getByYear(year);
        } else if (category !== "all") {
          res = await getByCategory(category, page);
        } else {
          res = await getPopularMovies(page);
        }
        if (!ignore) {
          setMovies(res.results);
          setTotalPages(res.total_pages);
        }
      } catch (err) {
        console.log(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchMovies();
    return () => {
      ignore = true;
    };
  }, [query, category, year, page]);

  const fetchMovieDetails = async (id) => {
    try {
      setLoading(true);
      const res = await getMovieById(id);
      setMovieDetails(res);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        query,
        setQuery,
        category,
        setCategory,
        loading,
        year,
        setYear,
        fetchMovieDetails,
        MovieDetails,
        ratings,
        setMovieRating,
        page,
        setPage,
        totalPages,
        setTotalPages,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default MovieProvider;
