import React from 'react';
import './Mamnun.css'
import { useSettings } from '../../context/SettingsContext'

function Mamnun() {
  const { t } = useSettings()
  return (
    <section className="mamnun-section">

      <div className="mamnun-header">
          <h2>{t('reviewsTitle')}</h2>
          <div className="mamnun-arrows">
            <button className="arrow-btn">
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button className="arrow-btn">
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
      </div>

      <div className="container">
        

        {/* <div className="mamnun-grid">
          <div className="review-card">
            <div className="review-stars">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
            </div>
            <div className="review-author">
              <h3>Sarah M.</h3>
              <i className="fa-solid fa-circle-check check-icon"></i>
            </div>
            <p className="review-text">
              Shop.co orqali olgan jihozlarim sifati va uslubi meni hayratda qoldirdi. Kundalik foydalanishdan tortib, maxsus tadbirlar uchun hamma narsa yuqori darajada!
            </p>
          </div>

          <div className="review-card2">
            <div className="review-stars">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
            </div>
            <div className="review-author">
              <h3>Alex K.</h3>
              <i className="fa-solid fa-circle-check check-icon"></i>
            </div>
            <p className="review-text">
              Shaxsiy uslubimga mos keladigan jihozlarni topish qiyin edi, lekin Shop.co bilan tanishganimdan so'ng, barcha kerakli narsalarni bir joydan topa oldim. Ularning tanlovi ajoyib!
            </p>
          </div>

          <div className="review-card3">
            <div className="review-stars">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
            </div>
            <div className="review-author">
              <h3>James L.</h3>
              <i className="fa-solid fa-circle-check check-icon"></i>
            </div>
            <p className="review-text">
              Yangi va o'ziga xos jihozlar qidirib yurganimda Shop.co saytini topdim. Ularning assortimentlari xilma-xil va dolzarb.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default Mamnun;