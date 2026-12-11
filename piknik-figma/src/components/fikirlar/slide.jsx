import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './Slide.css';
import { useSettings } from '../../context/SettingsContext';

// import required modules
import { Pagination,  Autoplay } from 'swiper/modules';

// Fikrlar ro'yxati: ism va matn kaliti (matnlar translations.js da)
const reviews = [
  { name: 'Sarah M.', key: 'review1' },
  { name: 'Alex K.', key: 'review2' },
  { name: 'James L.', key: 'review3' },
  { name: 'James L.', key: 'review3' },
];

export default function App() {
  const { t } = useSettings();

  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        // Ekran kengligiga qarab nechta fikr ko'rinishi: telefon 1 ta, planshet 2 ta, kompyuter 3 ta
        breakpoints={{
          768: { slidesPerView: 2, spaceBetween: 24 },
          1100: { slidesPerView: 3, spaceBetween: 30 },
        }}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {reviews.map((r, i) => (
          <SwiperSlide key={i}>
            <div className="review-card4">
              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((s) => (
                  <i key={s} className="fa-solid fa-star"></i>
                ))}
              </div>
              <div className="review-author">
                <h3>{r.name}</h3>
                <i className="fa-solid fa-circle-check check-icon"></i>
              </div>
              <p className="review-text">{t(r.key)}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
