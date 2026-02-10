import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageOfMovieUI from './UI/PageOfMovieUI';

const PageOfMovie = ({ type }) => {
  const { id } = useParams();
  const [movieData, setMovieData] = useState();
  const [images, setImages] = useState([]);
  const key = import.meta.env.VITE_TMDB_API_KEY;

  const [reviews, setReviews] = useState([]);

  const url =
    type === 'movie'
      ? `https://api.themoviedb.org/3/movie/${id}`
      : `https://api.themoviedb.org/3/tv/${id}`;

  const getMovieData = async () => {
    try {
      const response = await fetch(`${url}?api_key=${key}&language=ru-RU`);
      const data = await response.json();
      setMovieData(data);

      const imageRespose = await fetch(`${url}/images?api_key=${key}`);
      const imageData = await imageRespose.json();
      setImages(imageData.backdrops);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getMovieData();
  }, [id]);

  // обращаюсь к бекенду за отзывами
  const geReviews = async () => {
    try {
      const response = await fetch(`http://localhost:8080/movies/${id}/reviews`);
      console.log('REVIEWS response status:', response.status);

      const data = await response.json();
      console.log('REVIEWS data:', data);
      setReviews(data);
    } catch (error) {
      console.error('REVIEWS error:', error);
    }
  };

  useEffect(() => {
    geReviews();
  }, [id]);

  if (!movieData) return <div>Загрузка...</div>;

  const bgImg = images[0]?.file_path
    ? `https://image.tmdb.org/t/p/original/${images[0].file_path}`
    : null;

  return (
    <>
      <PageOfMovieUI movieData={movieData} bgImg={bgImg} type={type} reviews={reviews} />
    </>
  );
};

export default PageOfMovie;
