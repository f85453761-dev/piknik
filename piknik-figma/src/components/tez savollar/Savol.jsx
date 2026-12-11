import React from 'react'
import './Savol.css'
import { useSettings } from '../../context/SettingsContext'

function Savol() {
  const { t } = useSettings()

  return (
    <>
      <div className="savol-content">
        <h1 className='tez'>{t('faqTitle')}</h1>

        <div className="buyurtma">
          <div className="h1-i">
            <h1>{t('faqQ1')}</h1>
            <i className="fa-solid fa-xmark"></i>
          </div>
          <p>{t('faqA1')}</p>
        </div>

        {/* Qolgan 6 ta savol bir xil matnda (avvalgi dizayndagidek) */}
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div className="tolov" key={n}>
            <h2>{t('faqPay')}</h2>
            <i className="fa-solid fa-plus"></i>
          </div>
        ))}
      </div>
    </>
  )
}

export default Savol
