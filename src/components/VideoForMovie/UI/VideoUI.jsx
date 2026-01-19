import classes from './VideoUI.module.css'

const VideoUI = ({ background, title, video }) => {
    return (
        <div className={classes.content}>
            <h2>{title}</h2>
            <div>
                {video[0]?.key ?
                    <iframe className={classes.video}
                        src={`https://www.youtube.com/embed/${video[0]?.key}`}
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    />

                    :
                    <div>
                        <div className={classes.no_video}>
                            <p>К сожалению api не предоставил трейлер</p>
                        </div>
                        <img className={classes.no_video_img}
                            src={'https://image.tmdb.org/t/p/w500/' + background}
                        />
                    </div>
                }
            </div>
        </div>
    )
}

export default VideoUI