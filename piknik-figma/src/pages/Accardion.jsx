import React, { useState } from 'react';
import './Accardion.css';
import { useSettings } from '../context/SettingsContext';

// Savol/javob kalitlari (matnlari translations.js da)
const faqKeys = [1, 2, 3, 4];

function Accardion() {
  const { t } = useSettings();
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="accardion-container">
      {faqKeys.map((n, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className={`accardion ${isOpen ? 'open' : ''}`}
            onClick={() => handleToggle(index)}
          >
            <div className="accardion-top">
              <div className="accardion-text">
                <h1>{t('accQ' + n)}</h1>
                <p>{t('accSub')}</p>
              </div>

              <i
                className={`fa-solid fa-chevron-down accardion-icon ${
                  isOpen ? 'rotated' : ''
                }`}
              ></i>
            </div>

            {isOpen && (
              <div className="accardion-answer">
                <p>{t('accA' + n)}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Accardion;