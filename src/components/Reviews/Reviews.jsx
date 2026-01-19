import classes from './Reviews.module.css'

const Reviews = ({ reviews }) => {
    return (
        <>
            <h2 className={classes.reviewsTile}>Отзывы</h2>
            <div style={{ position: 'relative' }}>
                <div className={classes.reviesWrapper}>
                    {reviews.map((review) => {
                        return (
                            <div key={review.reviewId} className={classes.reviewsTiles}>
                                <div style={{ fontSize: '18px' }}>{review.reviewerName} </div>
                                <div style={{ paddingTop: '12px', paddingBottom: '12px' }}>{review.titleOfReview}</div>
                                {/* <div>{formatDate(review.dateOfCreation)}</div> */}
                                <div>{review.textOfReview}</div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default Reviews