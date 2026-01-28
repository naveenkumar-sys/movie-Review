import axios from "axios";
// console.log("API KEY:", import.meta.env.VITE_TMDB_API_KEY);

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

//fetch popular movie
export const getPopularMovies = async (page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`,
  );
  //   console.log(res.data.results || []);
  return res.data || [];
};

// fetch movie by query
export const getMovieByQuery = async (query, page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`,
  );
  //   console.log(res.data.results);
  return res.data || [];
};

// fetch movie by its id

export const getMovieById = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  //   console.log(res.data || []);
  return res.data || [];
};

// fetch movie by movie by year

export const getByYear = async (year, page = 1) => {
  const res =
    await axios.get(`${BASE_URL}/discover/movie?api_key=${API_KEY}&primary_release_year=${year}&page=${page}
`);
  //   console.log(res.data.results || []);
  return res.data || [];
};

// fetch movie by its category
export const getByCategory = async (category, page = 1) => {
  const res = await axios.get(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${category}&page=${page}`,
  );
  //   console.log(res.data.results);
  return res.data || [];
};
