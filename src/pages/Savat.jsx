import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import './Savat.css';

const BOT_TOKEN = '8977290488:AAH-CFSf8FlejnkUFh984kOPaj04xXw6MBo';
const CHAT_ID = '6534917925';

const DISCOUNT = 0.2;

const PROMO_CODES = {
  PIKNIK10: 10,
  CAMP15: 15,
  UZ20: 20,
};

function Savat() {
  const { items, removeFromCart, increase, decrease, setQty, clearCart, subtotal } = useCart();

  const { t } = useSettings();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMsg, setPromoMsg] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    ism: '',
    telefon: '',
    manzil: '',
    xabar: '',
  });

  const discount = Math.round(subtotal * DISCOUNT);
  const promoPercent = appliedPromo ? appliedPromo.percent : 0;
  const promoDiscount = Math.round(subtotal * promoPercent / 100);
  const total = subtotal - discount - promoDiscount;

  const handlePromo = () => {
    if (appliedPromo) {
      setAppliedPromo(null);
      setPromoInput('');
      setPromoMsg(null);
      return;
    }
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoMsg({ ok: false, key: 'promoEmpty' });
      return;
    }
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, percent: PROMO_CODES[code] });
      setPromoMsg({ ok: true, key: 'promoOk', p: PROMO_CODES[code] });
    } else {
      setPromoMsg({ ok: false, key: 'promoBad' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildOrderText = () =>
    [
      `🛒 ${t('tgNew')}`,
      `👤 ${t('tgName')}: ${formData.ism}`,
      `📞 ${t('tgPhone')}: ${formData.telefon}`,
      `📍 ${t('tgAddress')}: ${formData.manzil}`,
      `💬 ${t('tgMessage')}: ${formData.xabar || '-'}`,
      '',
      ...items.map((i) => `• ${i.nameKey ? t(i.nameKey) : i.name} x${i.qty} = $${i.price * i.qty}`),
      '',
      `${t('subtotal')}: $${subtotal}`,
      `${t('discount')}: -$${discount}`,
      ...(appliedPromo ? [`${t('tgPromo')} ${appliedPromo.code} (-${appliedPromo.percent}%): -$${promoDiscount}`] : []),
      `${t('total')}: $${total}`,
    ].join('\n');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: buildOrderText(),
        }),
      });

      const data = await response.json();

      if (!data.ok) {
        alert('Telegramga yuborishda xatolik: ' + data.description);
        return;
      }

      alert('Buyurtmangiz qabul qilindi!');
      setIsModalOpen(false);
      setFormData({ ism: '', telefon: '', manzil: '', xabar: '' });
      clearCart();
      setAppliedPromo(null);
      setPromoInput('');
      setPromoMsg(null);
    } catch (error) {
      alert('Internet yoki ulanishda xatolik yuz berdi.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="savat-buyurtma">
      <div className="savat-container">
        <h1 className="savat">{t('cartTitle')}</h1>

        {items.length === 0 && (
          <div className="savat-empty">
            <p>{t('cartEmpty')}</p>
            <Link to="/mahsulotlar">{t('cartStart')}</Link>
          </div>
        )}

        {items.map((item) => (
          <div className="savat-chodir" key={item.id}>
            <img src={item.image} alt={item.nameKey ? t(item.nameKey) : item.name} />

            <div className="chodir-info">
              <div className="h3-i">
                <h3>{item.nameKey ? t(item.nameKey) : item.name}</h3>
                <i
                  className="fa-solid fa-trash"
                  onClick={() => removeFromCart(item.id)}
                ></i>
              </div>

              <div className="price-value">
                <h2>${item.price}</h2>
                <div className="value">
                  <i
                    className="fa-solid fa-minus"
                    onClick={() => decrease(item.id)}
                  ></i>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => setQty(item.id, e.target.value)}
                  />
                  <i
                    className="fa-solid fa-plus"
                    onClick={() => increase(item.id)}
                  ></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="buyurtma-container">
        <h1>{t('summary')}</h1>

        <div className="p-price">
          <p>{t('subtotal')}</p>
          <h3>${subtotal}</h3>
        </div>

        <div className="p-price2">
          <p>{t('discount')}</p>
          <h3>-${discount}</h3>
        </div>

        {appliedPromo && (
          <div className="p-price2">
            <p>{t('promoRow', { p: appliedPromo.percent })}</p>
            <h3>-${promoDiscount}</h3>
          </div>
        )}

        <div className="p-price3">
          <p>{t('total')}</p>
          <h3>${total}</h3>
        </div>

        <div className="input-btn">
          <div className="iinput">
            <i className="fa-solid fa-tags"></i>
            <input
              placeholder={t('promoPlaceholder')}
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              disabled={!!appliedPromo}
              onKeyDown={(e) => e.key === 'Enter' && handlePromo()}
            />
          </div>

          <button type="button" onClick={handlePromo}>
            {appliedPromo ? t('promoRemove') : t('promoCheck')}
          </button>
        </div>

        {promoMsg && (
          <p className={promoMsg.ok ? 'promo-msg promo-ok' : 'promo-msg promo-bad'}>
            {t(promoMsg.key, { p: promoMsg.p })}
          </p>
        )}

        <button
          type="button"
          disabled={items.length === 0}
          onClick={() => setIsModalOpen(true)}
        >
          {t('order')} <i className="fa-solid fa-arrow-right-long"></i>
        </button>
      </div>

      {isModalOpen && (
        <div
          className="order-modal-overlay"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="order-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>
              {t('modalTitle1')}
              <br />
              {t('modalTitle2')}
            </h2>

            <form className="order-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>{t('fullName')}</label>
                <input
                  type="text"
                  name="ism"
                  placeholder={t('fullNamePh')}
                  value={formData.ism}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>{t('phone')}</label>
                <input
                  type="number"
                  name="telefon"
                  placeholder={t('phonePh')}
                  value={formData.telefon}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>{t('address')}</label>
                <input
                  type="text"
                  name="manzil"
                  placeholder={t('addressPh')}
                  value={formData.manzil}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>{t('message')}</label>
                <textarea
                  name="xabar"
                  placeholder={t('messagePh')}
                  value={formData.xabar}
                  onChange={handleChange}
                  rows="4"
                ></textarea>
              </div>

              <button type="submit" className="order-submit-btn" disabled={isSending}>
                {isSending ? '...' : t('submit')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Savat;