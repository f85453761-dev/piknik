import React from 'react';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import './Card.css'

// Mahsulotlar ro'yxati endi src/data/catalog.js da (server ham shu narxlardan foydalanadi)
import { PRODUCTS } from '../../data/catalog';

// Reytingga qarab yulduzchalarni chizadi (to'liq, yarim va bo'sh)
function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <>
      {Array.from({ length: full }, (_, i) => (
        <i key={`f${i}`} id="star" className="fa-solid fa-star"></i>
      ))}
      {half && <i id="star-half" className="fa-solid fa-star-half"></i>}
      {Array.from({ length: empty }, (_, i) => (
        <i key={`e${i}`} id="star-half" className="fa-regular fa-star"></i>
      ))}
    </>
  );
}

function ProductCard() {
  // Context dan savatga qo'shish funksiyasini olamiz
  const { addToCart } = useCart();
  const { t } = useSettings();

  return (
    <>
      <div className="container">
        <div className="grid">
          {/* Har bir mahsulot uchun bitta karta chiziladi */}
          {PRODUCTS.map((p) => (
            <div className="yigiladigon" key={p.id}>
              <img src={p.image} alt={t(p.nameKey)} />
              <h2 className="kreslo">{t(p.nameKey)}</h2>
              <div className="reyting">
                <Stars rating={p.rating} />
                <h3>{p.rating.toFixed(1)}/5</h3>
              </div>
              <div className="price-shop">
                <h2 className="price">$ {p.price}</h2>
                {/* Savatcha iconkasi: bosilsa mahsulot savatga tushadi va tepada yozuv chiqadi */}
                <i
                  id="shop"
                  className="fa-solid fa-cart-shopping"
                  style={{ cursor: 'pointer' }}
                  onClick={() => addToCart(p)}
                ></i>
              </div>
            </div>
          ))}
        </div>

        <hr />
      </div>

      <div className="bt-div">
        <button className="btn">{t('viewAll')}</button>
      </div>
    </>
  );
}

export default ProductCard;
