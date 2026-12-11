import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './Slide.css';

// import required modules
import { Pagination,  Autoplay } from 'swiper/modules';

export default function App() {
  return (
    <>
      <Swiper

        slidesPerView={3}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}

        autoplay={{
            delay: 3000,
            disableOnInteraction:false,
        }}

        modules={[Pagination, ,Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
            <div className="review-card4">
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
              Shop.co orqali olgan jihozlarim sifati va uslubi meni hayratda  qoldirdi. Kundalik foydalanishdan tortib, maxsus tadbirlar uchun hamma narsa yuqori darajada!
            </p>
          </div>
          </SwiperSlide>


        <SwiperSlide>
            <div className="review-card4">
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
          </SwiperSlide>


        <SwiperSlide>
            <div className="review-card4">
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
          </SwiperSlide>

          <SwiperSlide>
            <div className="review-card4">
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
          </SwiperSlide>
      </Swiper>
    </>
  );
}
