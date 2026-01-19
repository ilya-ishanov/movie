import classes from './ButtonDownload.module.css'

const ButtonDownload = ({ setPageNumber, pageNumber }) => {
  return (
    <div className={classes.wrapper}>
      <button
        onClick={() => setPageNumber(pageNumber + 1)}>
        Загрузить еще
      </button>
    </div>
  )
}

export default ButtonDownload