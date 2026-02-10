import { useRef, useEffect, useState } from 'react';
import { fetchMovies } from '../../api/movies';
import PopularMoviesUI from './UI/PopularMoviesUI';

const PopularMovies = ({ endpoint, type, title }) => {
  const [movies, setMovie] = useState([]);
  const [loading, setLoading] = useState(true);

  const getMovies = async () => {
    try {
      const data = await fetchMovies(endpoint);

      const normalized = data.results.map((item) => ({
        id: item.id,
        title: type === 'movie' ? item.title : item.name,
        date: type === 'movie' ? item.release_date : item.first_air_date,
        vote: item.vote_average,
        poster_path: item.poster_path,
      }));

      setMovie(normalized);
    } catch (error) {
      console.error(error);
      setMovie([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, [endpoint, type]);

  const containerRef = useRef(null);

  const scrollRight = () => {
    containerRef.current.scrollBy({
      left: +300,
      behavior: 'smooth',
    });
  };

  const scrollLeft = () => {
    containerRef.current.scrollBy({
      left: -300,
      behavior: 'smooth',
    });
  };

  if (loading) return null;

  if (movies.length === 0) return null;

  return (
    <PopularMoviesUI
      movies={movies}
      title={title}
      type={type}
      scrollRight={scrollRight}
      scrollLeft={scrollLeft}
      containerRef={containerRef}
    />
  );
};

export default PopularMovies;
