import './App.css';
import Movies from './components/Movies/Movies';
import PageOfMovie from './components/PageOfMovie/PageOfMovie';
import PopularMovies from './components/PopularMovies/PopularMovies';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
import PopularActors from './components/PopularActors/PopularActors';
import ActorPage from './components/ActorPage/ActorPage';
import TvShow from './components/TvShow/TvShow';
import Actors from './components/Actors/Actors';
import ImgComponent from './components/ImgComponent/ImgComponent';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <BrowserRouter>
      <nav className="menu">
        <Link to={`/`}>
          <div className="logo">SomeMovies</div>
        </Link>
        <div className="menu-right">
          <Link to={`/movies`}>
            <div>Фильмы</div>
          </Link>
          <Link to={`/tvshow`}>
            <div>Сериалы</div>
          </Link>
          <Link to={`/actors`}>
            <div>Актеры</div>
          </Link>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            // Главная страница (/)
            <>
              <ImgComponent />
              <PopularMovies title="Популярные фильмы" type="movie" endpoint="/movie/popular" />
              <PopularMovies
                title="Лучший рейтинг фильмов"
                type="movie"
                endpoint="/movie/top_rated"
              />
              <PopularMovies title="Смотрите в кино" type="movie" endpoint="/movie/upcoming" />
              <PopularMovies title="Сериалы" type="tv" endpoint="/tv/popular" />
              <PopularActors />
            </>
          }
        />

        <Route path="/movie/:id" element={<PageOfMovie type="movie" />} />
        <Route title="Фильмы" path="/movies" element={<Movies type="movie" />} />
        <Route title="Сериалы" path="/tvshow" element={<TvShow type="tv" />} />
        <Route path="/person/:id" element={<ActorPage />} />
        <Route path="/tv/:id" element={<PageOfMovie type="tv" />} />
        <Route path="/actors" element={<Actors type="actors" />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
export default App;
