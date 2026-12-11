import React, { useState } from 'react';
import './Accardion.css';

const faqItems = [
  {
    question: "To'lov usuli qanday?",
    subtitle: 'Batafsil ma’lumot uchun bosing',
    answer:
      "Siz buyurtmalar uchun naqd pul, Click, Payme yoki bank kartasi (Uzcard / Humo) orqali to'lov qilishingiz mumkin.",
  },
  {
    question: 'Yetkazib berish qancha vaqt oladi?',
    subtitle: 'Batafsil ma’lumot uchun bosing',
    answer:
      "Yetkazib berish odatda 1–3 ish kuni ichida amalga oshiriladi. Viloyatlarga pochta yoki kuryer xizmati orqali jo'natiladi.",
  },
  {
    question: 'Mahsulotni almashtirish yoki qaytarish mumkinmi?',
    subtitle: 'Batafsil ma’lumot uchun bosing',
    answer:
      "Ha, mahsulot ishlatilmagan va asl ko'rinishida bo'lsa, olgan kuningizdan boshlab 7 kun ichida qaytarish yoki boshqasiga almashtirish mumkin.",
  },
  {
    question: 'Chodir va lager jihozlariga kafolat bormi?',
    subtitle: 'Batafsil ma’lumot uchun bosing',
    answer:
      "Barcha asosiy jihozlar sifat tekshiruvidan o'tadi va ishlab chiqarish nuqsonlariga qarshi kafolat bilan taqdim etiladi.",
  },
];

function Accardion() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="accardion-container">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className={`accardion ${isOpen ? 'open' : ''}`}
            onClick={() => handleToggle(index)}
          >
            <div className="accardion-top">
              <div className="accardion-text">
                <h1>{item.question}</h1>
                <p>{item.subtitle}</p>
              </div>

              <i
                className={`fa-solid fa-chevron-down accardion-icon ${
                  isOpen ? 'rotated' : ''
                }`}
              ></i>
            </div>

            {isOpen && (
              <div className="accardion-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Accardion;