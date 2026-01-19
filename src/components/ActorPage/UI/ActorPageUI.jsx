import { Link } from 'react-router-dom'
import { formatDate } from '../../../api/dateFormat'
import classes from './ActorPageUI.module.css'

const ActorPageUI = ({ actorInfo, actorData }) => {

    return (
        <>
            <div className={classes.actorHeader}>
                {<img src={actorInfo.profile_path
                    ? 'https://image.tmdb.org/t/p/w500/' + actorInfo.profile_path
                    : 'https://upload.wikimedia.org/wikipedia/commons/f/fc/No_picture_available.png'}
                    className={classes.actorPhoto} />}

                <div className={classes.actorInfo}>
                    <h2 className={classes.actorName}>
                        {actorInfo.name}
                    </h2>
                    <p>{actorInfo.biography}</p>
                    <p>Дата рождения: {formatDate(actorInfo.birthday)}</p>
                    <p>Место рождения: {actorInfo.place_of_birth}</p>
                    <p>Рейтинг популярности: {actorInfo.popularity}</p>
                </div>
            </div>


            {actorData.length > 0 && (
                <>
                    <h2>В фильмах которых {actorInfo.gender === 1 ? 'снималась' : 'снимался'}
                        {actorInfo.name}
                    </h2>
                    <div className={classes.moviesGrid}>
                        {actorData.map((data) => {
                            return (
                                <div key={data.id} className={classes.movieCard}>
                                    <Link to={`/movie/${data.id}`}>
                                        {<img src={data.backdrop_path
                                            ? 'https://image.tmdb.org/t/p/w500/' + data.backdrop_path
                                            : '../../../src/assets/nophoto.jpg'}
                                            className={classes.movieImage}
                                        />}
                                        <div>{data.title}</div>
                                    </Link>
                                    <div>Рейтинг: {(data.vote_average).toFixed(1)}</div>
                                </div>
                            )
                        })}
                    </div>
                </>
            )}
        </>
    )
}
export default ActorPageUI