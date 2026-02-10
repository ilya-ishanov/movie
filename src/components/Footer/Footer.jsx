import classes from './Footer.module.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className={classes.footer}>
      <div className={classes.menu}>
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
    </div>
  );
};

export default Footer;
