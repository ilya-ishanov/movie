import classes from './ActorsUiTiles.module.css';
import { Link } from 'react-router-dom';
const ActorsUiTiles = ({ value, actorsToRender }) => {
  return (
    <>
      <h2>{value ? 'Результаты поиска' : 'Актеры'}</h2>
      <div className={classes.carousel_wrapper}>
        {actorsToRender.map((actor) => {
          return (
            <div className={classes.container} key={actor.id}>
              <Link to={`/person/${actor.id}`}>
                {
                  <img
                    src={
                      actor.profile_path
                        ? 'https://image.tmdb.org/t/p/w500/' + actor.profile_path
                        : 'https://upload.wikimedia.org/wikipedia/commons/f/fc/No_picture_available.png'
                    }
                  />
                }
                <div className={classes.actors_name}>{actor.name}</div>
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ActorsUiTiles;
