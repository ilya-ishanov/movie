import { useEffect, useState } from 'react';
import SearchMovie from '../SearchMovie/SearchMovie';
import ButtonDownload from '../ButtonDownload/ButtonDownload';
import MovieTiles from '../MovieTiles/MovieTiles';
import { fetchMovies } from '../../api/movies';

const Movies = ({ type }) => {
  const [movies, setMovie] = useState([]);
  const [pageNumber, setPageNumber] = useState(3);
  const key = import.meta.env.VITE_TMDB_API_KEY;

  const getMovies = async () => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=ru-RU&page=` +
          pageNumber,
      );
      const data = await response.json();
      setMovie([...movies, ...data.results]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getMovies();
  }, [pageNumber]);

  // ---------------------------------------------------------------------------------------------------------
  // Поиск
  const [searchMovies, setSearchMovies] = useState([]);
  const [value, setValue] = useState('');

  const apiRequest = `https://api.themoviedb.org/3/search/movie?api_key=${key}&language=ru-RU`;

  const getSearchMovies = async () => {
    try {
      const response = await fetch(`${apiRequest}&query=${value}`);
      const data = await response.json();
      setSearchMovies(data.results);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getSearchMovies();
  }, [value]);

  const moviesToRender = value ? searchMovies : movies;

  return (
    <>
      <SearchMovie value={value} setValue={setValue} type={type} />
      <h2>{value ? 'Результаты поиска' : 'Фильмы'}</h2>

      <MovieTiles moviesToRender={moviesToRender} type={type} />

      {value === '' && <ButtonDownload setPageNumber={setPageNumber} pageNumber={pageNumber} />}
    </>
  );
};

export default Movies;
