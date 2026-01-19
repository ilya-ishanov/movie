import VideoForMovies from "../../VideoForMovie/VideoForMovie"
import classes from './PageOfMovieUI.module.css'
import PageOfMovieTextContent from './PageOfMovieTextContent'
import ActorsForOneMovie from "../../ActorsForOneMovie/ActorsForOneMovie"
import PopularMovies from "../../PopularMovies/PopularMovies"
import { formatDate } from '../../../api/dateFormat'
import Reviews from "../../Reviews/Reviews"

const PageOfMovieUI = ({ movieData, bgImg, type, reviews }) => {
    return (
        <>
            <div className={classes.movieHero} style={{ backgroundImage: `url(${bgImg})` }}>
                <div className={classes.movieHeroOverlay} />
                <div className={classes.movieHeroContent}>
                    <img className={classes.movieHeroPoster}
                        src={`https://image.tmdb.org/t/p/w500/${movieData.poster_path}`}
                    />
                    <PageOfMovieTextContent movieData={movieData} type={type} />
                </div>
            </div>

            <VideoForMovies title={'Трейлер'} idMovie={movieData.id} background={movieData.backdrop_path} type={type} />

            <ActorsForOneMovie idMovie={movieData.id} type={type} />
            <div className={classes.movieRecomend}>
                <PopularMovies title={'Рекомендованные'} type={type}
                    endpoint={`/${type}/${movieData.id}/recommendations`} />
            </div>

            {reviews.length > 0 && (
                <Reviews reviews={reviews} />)}
        </>
    )
}

export default PageOfMovieUI