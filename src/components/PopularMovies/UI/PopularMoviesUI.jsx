import classes from './PopularMoviesUI.module.css';
import { Link } from 'react-router-dom';
import { formatDate } from '../../../api/dateFormat';
import { useHorizontalScroll } from '../../../hooks/useHorizontalScroll.js';

const PopularMoviesUI = ({ movies, title, scrollLeft, scrollRight, containerRef, type }) => {
  const { isStart, isEnd } = useHorizontalScroll(containerRef);
  return (
    <>
      <h2>{title}</h2>
      <div className={classes.carousel_wrapper}>
        {!isStart && (
          <button onClick={scrollLeft} className={`${classes.carousel_btn} ${classes.left}`}>
            ‹
          </button>
        )}
        {!isEnd && (
          <button onClick={scrollRight} className={`${classes.carousel_btn} ${classes.right}`}>
            ›
          </button>
        )}
        <div className={classes.container} ref={containerRef}>
          {movies.map((movie) => {
            return (
              <div key={movie.id}>
                <Link to={`/${type}/${movie.id}`}>
                  <img
                    src={'https://image.tmdb.org/t/p/w500/' + movie.poster_path}
                    className={classes.movie_img}
                  />
                  <div style={{ marginTop: '5px' }}> {movie.title}</div>
                </Link>
                <div>{formatDate(movie.date)}</div>
                <div>Регинг: {movie.vote.toFixed(1)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default PopularMoviesUI;
