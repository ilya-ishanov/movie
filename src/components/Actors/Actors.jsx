import { useEffect, useState } from 'react';
import ButtonDownload from '../ButtonDownload/ButtonDownload';
import SearchMovie from '../SearchMovie/SearchMovie';
import ActorsUiTiles from './UI/ActorsUiTiles';

const Actors = ({ type }) => {
  const [actors, setActors] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const key = import.meta.env.VITE_TMDB_API_KEY;

  const getActors = async () => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/person/popular?api_key=${key}&language=ru-RU&page=${pageNumber}`,
      );
      const data = await response.json();

      setActors((prev) => {
        const existingIds = new Set(prev.map((actor) => actor.id));
        const uniqueNewActors = data.results.filter((actor) => !existingIds.has(actor.id));
        return [...prev, ...uniqueNewActors];
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getActors();
  }, [pageNumber]);

  // ---------------------------------------------------------------------------------------------------------
  // Поиск

  const [searchActors, setSearchActors] = useState([]);
  const [value, setValue] = useState('');

  const urlApiSearchActors =
    'https://api.themoviedb.org/3/search/person?api_key=3385abf4ef3c548fa4e724861edacd20&language=ru-RU';

  const searchGetActors = async () => {
    try {
      const responce = await fetch(`${urlApiSearchActors}&query=${value}`);
      const data = await responce.json();
      setSearchActors(data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    searchGetActors();
  }, [value]);

  if (actors.length === 0)
    return <div style={{ color: 'white' }}>Загрузка страницы актеров...</div>;

  const actorsToRender = value ? searchActors : actors;
  return (
    <>
      <SearchMovie type={type} value={value} setValue={setValue} />
      <ActorsUiTiles value={value} actorsToRender={actorsToRender} />
      {value === '' && <ButtonDownload setPageNumber={setPageNumber} pageNumber={pageNumber} />}
    </>
  );
};

export default Actors;
