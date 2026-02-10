const BASE_URL = 'https://api.themoviedb.org/3';
const key = import.meta.env.VITE_TMDB_API_KEY;
const API_KEY = `?api_key=${key}`;

export const fetchMovies = async (endpoint) => {
  const responce = await fetch(`${BASE_URL}${endpoint}${API_KEY}&language=ru-RU`);
  return responce.json();
};
