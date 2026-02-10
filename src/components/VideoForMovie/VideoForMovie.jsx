import { useState, useEffect } from 'react';
import VideoUI from './UI/VideoUI';

const VideoForMovies = (props) => {
  const [video, setVideo] = useState([]);
  const key = import.meta.env.VITE_TMDB_API_KEY;

  const url =
    props.type === 'movie'
      ? `https://api.themoviedb.org/3/movie/${props.idMovie}`
      : `https://api.themoviedb.org/3/tv/${props.idMovie}`;

  const getVideo = async () => {
    try {
      const response = await fetch(`${url}/videos?api_key=${key}&language=ru-RU`);
      const data = await response.json();
      setVideo(data.results);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getVideo();
  }, [props.idMovie]);

  return <VideoUI title={props.title} video={video} background={props.background} />;
};

export default VideoForMovies;
