import React from 'react';
import './Footer.css'

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top">
          <div className="footer-col-logo">
            <img  src="/logoo.png" alt="Piknic Logo" className="footer-logo" />
            <div className="footer-socials">
              <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-github"></i></a>
            </div>
          </div>

     
          <div className="footer-col">
            <h3>KOMPANIYA</h3>
            <ul>
              <li><a href="#">Biz haqimizda</a></li>
              <li><a href="#">Xususiyatlar</a></li>
              <li><a href="#">Ishlash jarayoni</a></li>
              <li><a href="#">Karyera imkoniyatlari</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>YORDAM</h3>
            <ul>
              <li><a href="#">Mijozlarni qo'llab-quvvatlash</a></li>
              <li><a href="#">Yetkazib berish tafsilotlari</a></li>
              <li><a href="#">Shartlar va qoidalar</a></li>
              <li><a href="#">Maxfiylik siyosati</a></li>
            </ul>
          </div>

      
          <div className="footer-col">
            <h3>SAVOLLAR</h3>
            <ul>
              <li><a href="#">Hisob</a></li>
              <li><a href="#">Yetkazib berishni boshqarish</a></li>
              <li><a href="#">Buyurtmalar</a></li>
              <li><a href="#">To'lovlar</a></li>
            </ul>
          </div>

      
          <div className="footer-col">
            <h3>RESURSLAR</h3>
            <ul>
              <li><a href="#">Bepul e-kitoblar</a></li>
              <li><a href="#">Dasturlash bo'yicha qo'llanmalar</a></li>
              <li><a href="#">Qanday foydalanish - Blog</a></li>
              <li><a href="#">YouTube pley-list</a></li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

      
        
      </div>


      <div className="footer-bottom">
          <p>Shop.co © 2000-2023, All Rights Reserved</p>
          <div className="footer-cards">
            <img src="/visa.png" alt="" />
            <img src="/master.png" alt="" />
            <img src="/pay.png" alt="" />
            <img src="/app" alt="" />
            <img src="/an.png" alt="" />
          </div>
        </div>
    </footer>
  );
}

export default Footer;