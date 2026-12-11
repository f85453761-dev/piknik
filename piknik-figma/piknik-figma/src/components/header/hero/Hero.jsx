import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <div className="container">
      <div className="hero-container">
        <div className="hero-text">
          <h1 className="zor">
            Zor jihozlar bilan  sarguzashtlarni   kashf eting
          </h1>
          <p className="sarguzasht">
            Sarguzasht ishqibozlari uchun moʻljallangan ochiq havoda kerakli 
            jihozlarimizni kashf eting. Yuqori sifatli chodirlardan qulay lager 
            anjomlarigacha, hammasi sizning tajribangizni yuksaltirish uchun.
          </p>
          <button className="xarid">Xarid qiling</button>

          <div className="mijozlar">
            <div className="bir">
              <h1 className="son">
                200<span className="plus">+</span>
              </h1>
              <p className="xalqaro">Xalqaro brendlar</p>
            </div>

            <div className="ikki">
              <h1 className="son">
                2,000<span className="plus">+</span>
              </h1>
              <p className="xalqaro">Yuqori Sifatli Mahsulotlar</p>
            </div>

            <div className="uch">
              <h1 className="son">
                30,000<span className="plus">+</span>
              </h1>
              <p className="xalqaro">Baxtli mijozlar</p>
            </div>
          </div>
        </div>

        <div className="hero-img-box">
          <img src="/cordir.svg" alt="Chodir" />
        </div>
      </div>
    </div>
  );
}

export default Hero;