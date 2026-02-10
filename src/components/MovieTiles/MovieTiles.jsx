import classes from './MovieTiles.module.css';
import { Link } from 'react-router-dom';
import { formatDate } from '../../api/dateFormat';

const MovieTiles = ({ moviesToRender, type }) => {
  return (
    <div className={classes.container}>
      {moviesToRender.map((movie) => {
        return (
          <div key={movie.id}>
            <Link to={`/${type}/${movie.id}`}>
              <img
                src={'https://image.tmdb.org/t/p/w500/' + movie.poster_path}
                className={classes.movie_img}
              />
              <div className={classes.title}> {type === 'movie' ? movie.title : movie.name}</div>
            </Link>
            <div style={{ position: 'relative' }}>
              {type === 'movie' ? formatDate(movie.release_date) : formatDate(movie.first_air_date)}
            </div>
            <div className={classes.rate}>{movie.vote_average.toFixed(1)}</div>
          </div>
        );
      })}
    </div>
  );
};

export default MovieTiles;
