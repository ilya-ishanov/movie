import classes from './Search.module.css';

const SearchMovie = ({ value, setValue, type }) => {
  const getPlaceholder = () => {
    if (type === 'movie') return 'Введите название фильма который ищите';
    if (type === 'tv') return 'Введите название сериала который ищите';
    if (type === 'actors') return 'Введите имя актера, актрисы который ищите';

    return 'Введите запрос';
  };

  return (
    <div className={classes.movie_bg}>
      <input
        type="text"
        placeholder={getPlaceholder()}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
};

export default SearchMovie;
