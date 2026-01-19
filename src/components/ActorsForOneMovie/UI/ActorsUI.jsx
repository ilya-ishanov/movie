import classes from './ActorsUI.module.css'
import { Link } from 'react-router-dom';
import { useHorizontalScroll } from '../../../hooks/useHorizontalScroll.js'

const ActorsUI = ({ title, actors, scrollLeft, scrollRight, containerRef }) => {
    const { isStart, isEnd } = useHorizontalScroll(containerRef)
    return (
        <>
            <h2 className={classes.h2_block}>
                {title}
            </h2>
            <div className={classes.carousel}>
                {!isStart && (
                    <button onClick={scrollLeft} className={`${classes.carousel_btn} ${classes.left}`}>‹</button>)}
                {!isEnd && (
                    <button onClick={scrollRight} className={`${classes.carousel_btn} ${classes.right}`}>›</button>)}
                <div className={classes.carousel_wrapper} ref={containerRef}>
                    {actors.map((actor) => {
                        return (
                            <div className={classes.container}>
                                <Link to={`/person/${actor.id}`}>
                                    {<img src={actor.profile_path
                                        ? 'https://image.tmdb.org/t/p/w500/' + actor.profile_path
                                        : 'https://upload.wikimedia.org/wikipedia/commons/f/fc/No_picture_available.png'}
                                    />}
                                    <div className={classes.actors_name}>{actor.name}</div>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default ActorsUI