import classes from './PageOfMovieUI.module.css';
import { formatDate } from '../../../api/dateFormat';

const PageOfMovieTextContent = ({ movieData, type }) => {
  return (
    <div>
      <h2 className={classes.movieHeroTitle}>
        {type === 'movie' ? movieData.title : movieData.name} (
        {type === 'movie'
          ? movieData.release_date.slice(0, 4)
          : movieData.first_air_date.slice(0, 4)}
        )
      </h2>
      <p>
        <b>Премьера в мире: </b>
        {type === 'movie'
          ? formatDate(movieData.release_date)
          : formatDate(movieData.first_air_date)}
      </p>
      <p>
        <b>Рейтинг:</b> {movieData.vote_average.toFixed(1)}
      </p>
      <p>
        <b>{type === 'movie' ? 'Продолжительность:' : 'Количество сезонов:'}</b>{' '}
        {type === 'movie' ? `${movieData.runtime} мин` : movieData.number_of_seasons}
      </p>

      {type === 'movie' && (
        <>
          <p>
            {' '}
            <b>Бюджет:</b>{' '}
            {movieData.budget ? `${movieData.budget.toLocaleString('ru-RU')} $` : '—'}
          </p>
          <p>
            <b>Сборы в мире:</b>{' '}
            {movieData.revenue ? `${movieData.revenue.toLocaleString('ru-RU')} $` : '—'}
          </p>
        </>
      )}

      <p>
        <b>Слоган:</b>
        <i> {movieData.tagline ? movieData.tagline : '—'}</i>
      </p>
      <p className={classes.movieOverview}>
        <b>О фильме: </b> {movieData.overview}
      </p>
    </div>
  );
};

export default PageOfMovieTextContent;
