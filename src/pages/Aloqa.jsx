import React from 'react'
import './Aloqa.css'
import { useSettings } from '../context/SettingsContext'

function Aloqa() {
  const { t } = useSettings()

  return (
    <>
      <div className="aloqa-hero">
        <img src="/boglanish.png" alt="Banner" className="hero-img" />
        <div className="hero-text">
          <h1>{t('contactHero')}</h1>
        </div>
      </div>

      <div className="aloqa-bottom">
        <div className="aloqa-bottom-text">
          <h1>{t('contactTitle1')} <br /> {t('contactTitle2')}</h1>
          <p>{t('contactDesc1')} <br /> {t('contactDesc2')}</p>

          <div className="icon-text">
            <i className="fa-solid fa-location-dot"></i>
            <h3>1055 Arthur ave Elk Groot, 67. <br />New Palmas South Carolina.</h3>
          </div>

          <div className="icon-text">
            <i className="fa-solid fa-phone"></i>
            <h3>+1 234 678 9108 99</h3>
          </div>

          <div className="icon-text">
            <i className="fa-solid fa-envelope"></i>
            <h3>Contact@moralizer.com</h3>
          </div>
        </div>

        <div className="aloqa-bottom-inputs">
          <div className="names">
            <input id='nam' placeholder={t('contactName')} type="text" />
            <input placeholder={t('contactLast')} type="text" />
          </div>
          <input id='ema' placeholder={t('contactEmail')} type="email" />
          <input id='num' placeholder={t('contactPhone')} type="number" />
          <textarea placeholder={t('contactMsg')} name="" id="textarea"></textarea>
        </div>
      </div>
    </>
  )
}

export default Aloqa
