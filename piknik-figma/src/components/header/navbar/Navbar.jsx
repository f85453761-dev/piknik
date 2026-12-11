import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useSettings } from '../../../context/SettingsContext';

function Navbar() {
  const [open, setOpen] = useState(false);
  // count = savatdagi mahsulotlarning umumiy soni
  const { count } = useCart();
  // t = tarjima, lang/setLang = til, theme/toggleTheme = tungi/kunduzgi rejim
  const { t, lang, setLang, theme, toggleTheme } = useSettings();

  return (
    <>
      <div className="container nav-container">
        <nav className="nav">
          <img src="/1-removebg 1.svg" alt="Chodir rasmi" />

          <ul className={open ? 'nav-links active' : 'nav-links'}>
            <li><Link to="/" onClick={() => setOpen(false)}>{t('navHome')}</Link></li>
            <li><Link to="/mahsulotlar" onClick={() => setOpen(false)}>{t('navProducts')}</Link></li>
            <li><Link to="/aloqa" onClick={() => setOpen(false)}>{t('navContact')}</Link></li>
            <li><Link to="/blog" onClick={() => setOpen(false)}>{t('navBlog')}</Link></li>
          </ul>

          <div className="input">
            <i id="search" className="fa-solid fa-magnifying-glass"></i>
            <input id="inp" placeholder={t('searchPlaceholder')} type="text" />

            {/* Til tanlash: O'Z / RU / EN */}
            <select
              className="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="Language"
            >
              <option value="uz">O‘Z</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>

            {/* Tungi / kunduzgi rejim tugmasi */}
            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? t('themeToLight') : t('themeToDark')}
              aria-label={theme === 'dark' ? t('themeToLight') : t('themeToDark')}
            >
              <i className={theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}></i>
            </button>

            <Link to="/savat" className="cart-link" aria-label={t('cartTitle')}>
              <i className="fa-solid fa-cart-shopping"></i>
              {/* Savatda mahsulot bo'lsagina iconka tepasida son chiqadi */}
              {count > 0 && <span className="cart-badge">{count}</span>}
            </Link>
            <i
              id="bars"
              className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}
              onClick={() => setOpen(!open)}
            ></i>
          </div>
        </nav>
      </div>

      <hr />
    </>
  );
}

export default Navbar;
