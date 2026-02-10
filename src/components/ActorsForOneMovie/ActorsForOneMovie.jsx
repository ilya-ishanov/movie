import { useRef, useState, useEffect } from 'react';
import ActorsUI from './UI/ActorsUI';

const ActorsForOneMovie = ({ idMovie, type }) => {
  const [actors, setActors] = useState([]);
  const containerRef = useRef(null);
  const key = import.meta.env.VITE_TMDB_API_KEY;

  const url =
    type === 'movie'
      ? `https://api.themoviedb.org/3/movie/${idMovie}`
      : `https://api.themoviedb.org/3/tv/${idMovie}`;

  const getActors = async () => {
    try {
      const response = await fetch(`${url}/credits?api_key=${key}&language=ru-RU`);
      const data = await response.json();
      setActors(data.cast);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getActors();
  }, [idMovie, type]);

  if (actors.length === 0) return null;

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

  return (
    <>
      <ActorsUI
        title={'В главных ролях'}
        actors={actors}
        scrollRight={scrollRight}
        scrollLeft={scrollLeft}
        containerRef={containerRef}
      />
    </>
  );
};

export default ActorsForOneMovie;
