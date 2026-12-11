import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';

function Navbar() {
  const [open, setOpen] = useState(false);
  // count = savatdagi mahsulotlarning umumiy soni
  const { count } = useCart();

  return (
    <>
      <div className="container">
        <nav className="nav">
          <img src="/1-removebg 1.svg" alt="Chodir rasmi" />

          <ul className={open ? 'nav-links active' : 'nav-links'}>
            <li><Link to="/" onClick={() => setOpen(false)}>Bosh sahifa</Link></li>
            <li><Link to="/mahsulotlar" onClick={() => setOpen(false)}>Mahsulotlar</Link></li>
            <li><Link to="/aloqa" onClick={() => setOpen(false)}>Aloqa</Link></li>
            <li><Link to="/blog" onClick={() => setOpen(false)}>Blog</Link></li>
          </ul>

          <div className="input">
            <i id="search" className="fa-solid fa-magnifying-glass"></i>
            <input id="inp" placeholder="Search for products..." type="text" />
            <Link to="/savat" className="cart-link">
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