import style from './Header.module.css'
import { Link, useNavigate } from 'react-router-dom';

function Header({ globalSearchTerm, setGlobalSearchTerm, cartCount = 0 }) {

  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && globalSearchTerm.trim() !== '') {
      navigate('/');
    }
  };


  return (
    <header>
      <div className={style.logoWrapper}>
        <Link to={`/`}>
          <h1 className={style.logoText}>birazıburada</h1>
        </Link>

      </div>

      <div className={style.searchBarWrapper}>
        <input className={style.searchBar} type="search" placeholder='Ürün, Kategori veya Marka Ara' value={globalSearchTerm} onChange={(e) => setGlobalSearchTerm(e.target.value)} onKeyDown={handleSearchSubmit} />
      </div>

      <div className={style.menuWrapper}>
        <nav>
          <ul>
            <li>
              <Link className={style.favoritesBox} to="/favorilerim">
                <span className={style.menuText}>Favorilerim</span>
              </Link>
            </li>
            <li>
              <Link className={style.cartBox} to="/sepet">
                <span className={style.menuText}>Sepet</span>
                <span className={style.cartProductNumber}>{cartCount}</span>
              </Link>
            </li>
            <li>
              <Link className={style.accountBox} to="/hesabim">
                <span className={style.menuText}>Hesabım</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>

    </header>
  );

}

export default Header