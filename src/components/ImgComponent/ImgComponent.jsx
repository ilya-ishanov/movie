import classes from './ImgComponent.module.css'

const ImgComponent = () => {
    return (
        <>
            <div className={classes.mainImg}>
                <p>Поиск по миру кино<br />
                    <br />
                    <span>
                        Тысячи фильмов, сериалов и актёров <br />в одном месте</span></p>
            </div>
        </>
    )
}

export default ImgComponent