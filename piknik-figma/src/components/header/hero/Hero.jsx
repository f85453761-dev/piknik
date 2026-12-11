import React from 'react';
import './Hero.css';
import { useSettings } from '../../../context/SettingsContext';

function Hero() {
  const { t } = useSettings();
  return (
    <div className="container">
      <div className="hero-container">
        <div className="hero-text">
          <h1 className="zor">{t('heroTitle')}</h1>
          <p className="sarguzasht">{t('heroDesc')}</p>
          <button className="xarid">{t('heroBuy')}</button>

          <div className="mijozlar">
            <div className="bir">
              <h1 className="son">
                200<span className="plus">+</span>
              </h1>
              <p className="xalqaro">{t('heroBrands')}</p>
            </div>

            <div className="ikki">
              <h1 className="son">
                2,000<span className="plus">+</span>
              </h1>
              <p className="xalqaro">{t('heroProducts')}</p>
            </div>

            <div className="uch">
              <h1 className="son">
                30,000<span className="plus">+</span>
              </h1>
              <p className="xalqaro">{t('heroClients')}</p>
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