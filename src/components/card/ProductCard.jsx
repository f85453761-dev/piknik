import React from 'react';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import './Card.css'

// Hamma mahsulotlar bitta joyda. Yangi mahsulot qo'shish uchun shu yerga yangi qator yozing.
// id har bir mahsulotda BOSHQA-BOSHQA bo'lishi shart (savatda shu bilan ajratiladi).
const PRODUCTS = [
  { id: 1, nameKey: 'p1', name: 'Chodir', image: '/Chodirr.png', price: 120, rating: 4.5 },
  { id: 2, nameKey: 'p2', name: 'Yig‘iladigan kreslo', image: '/yigiladigan kireslo.png', price: 240, rating: 3.5 },
  { id: 3, nameKey: 'p3', name: 'Qulay lager kreslosi', image: '/qulay.png', price: 180, rating: 4.5 },
  { id: 4, nameKey: 'p4', name: 'Yotish uchun sumka', image: '/uhlash.png', price: 130, rating: 4.5 },
  { id: 5, nameKey: 'p5', name: "Ko'chma oshxona stoli", image: '/kochma.png', price: 212, rating: 5 },
  { id: 6, nameKey: 'p6', name: 'Katta chodir', image: '/kotta.png', price: 145, rating: 4 },
  { id: 7, nameKey: 'p7', name: 'Katta hajmli sumka', image: '/sumka.png', price: 80, rating: 3 },
  { id: 8, nameKey: 'p8', name: "Lager uchun o'choq", image: '/ochoq.png', price: 210, rating: 4.5 },
];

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
