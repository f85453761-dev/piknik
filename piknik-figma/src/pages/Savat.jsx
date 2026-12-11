import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { DISCOUNT, PROMO_CODES } from '../data/catalog';
import './Savat.css';

// Chegirma va promo kodlar endi src/data/catalog.js da (server ham shu qiymatlardan foydalanadi)

function Savat() {
  // Savat ma'lumotlari va amallar CartContext dan keladi
  const { items, removeFromCart, increase, decrease, setQty, clearCart, subtotal } = useCart();

  const { t, lang } = useSettings();

  // Promo kod holati: yozilgan matn, qo'llangan kod, xabar
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null); // { code, percent } yoki null
  const [promoMsg, setPromoMsg] = useState(null); // { ok: true/false, text }

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    ism: '',
    telefon: '',
    manzil: '',
    xabar: '',
  });

  // Buyurtma yuborish holatlari:
  const [sending, setSending] = useState(false); // serverga yuborilmoqda
  const [orderError, setOrderError] = useState(''); // xato bo'lsa tarjima kaliti (masalan 'orderErr')
  const [orderDone, setOrderDone] = useState(null); // muvaffaqiyatli bo'lsa { id: buyurtma raqami }

  // Narxlar savatdagi mahsulotlardan avtomatik hisoblanadi
  const discount = Math.round(subtotal * DISCOUNT);
  // Promo kod qo'llangan bo'lsa, qo'shimcha chegirma hisoblanadi
  const promoPercent = appliedPromo ? appliedPromo.percent : 0;
  const promoDiscount = Math.round(subtotal * promoPercent / 100);
  const total = subtotal - discount - promoDiscount;

  // "Tekshirish" tugmasi: promo kodni tekshiradi (yoki qo'llangan bo'lsa olib tashlaydi)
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

  // Serverga (Vercel funksiyasi: /api/send-order) yuboriladigan ma'lumot.
  // Narxlarni va jami summani server o'zi hisoblaydi (katalog bo'yicha), shuning uchun
  // faqat mahsulot id si va soni yuboriladi. Telegram xabari serverda tayyorlanadi.
  const buildOrderPayload = () => ({
    customer: {
      ism: formData.ism.trim(),
      telefon: formData.telefon.trim(),
      manzil: formData.manzil.trim(),
      xabar: formData.xabar.trim(),
    },
    items: items.map((i) => ({ id: i.id, qty: i.qty })),
    promo: appliedPromo ? appliedPromo.code : null,
    lang, // mijoz qaysi tilda ko'rgani (operatorga ko'rsatiladi)
  });

  // "Yuborish" tugmasi: buyurtmani serverga yuboradi, server Telegram botga uzatadi
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return; // ikki marta bosilib ketmasin
    setSending(true);
    setOrderError('');

    try {
      const res = await fetch('/api/send-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildOrderPayload()),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null; // server JSON qaytarmadi (masalan, /api topilmadi)
      }

      if (!res.ok || !data || !data.ok) {
        // Xato: modal ochiq qoladi, ma'lumotlar va savat saqlanib turadi
        setOrderError(data && data.error === 'phone' ? 'orderErrPhone' : 'orderErr');
        return;
      }

      // Muvaffaqiyatli: modalni yopamiz, savatni tozalaymiz, "qabul qilindi" oynasini ko'rsatamiz
      setIsModalOpen(false);
      setFormData({ ism: '', telefon: '', manzil: '', xabar: '' });
      clearCart(); // buyurtmadan keyin savat tozalanadi
      setAppliedPromo(null);
      setPromoInput('');
      setPromoMsg(null);
      setOrderDone({ id: data.orderId });
    } catch {
      setOrderError('orderErrNet'); // internet yo'q yoki server javob bermadi
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="savat-buyurtma">
      <div className="savat-container">
        <h1 className="savat">{t('cartTitle')}</h1>

        {/* Savat bo'sh bo'lsa xabar ko'rsatiladi */}
        {items.length === 0 && (
          <div className="savat-empty">
            <p>{t('cartEmpty')}</p>
            <Link to="/mahsulotlar">{t('cartStart')}</Link>
          </div>
        )}

        {/* Savatdagi har bir mahsulot uchun bitta qator */}
        {items.map((item) => (
          <div className="savat-chodir" key={item.id}>
            <img src={item.image} alt={item.nameKey ? t(item.nameKey) : item.name} />

            <div className="chodir-info">
              <div className="h3-i">
                <h3>{item.nameKey ? t(item.nameKey) : item.name}</h3>
                {/* Trash: mahsulotni savatdan o'chiradi */}
                <i
                  className="fa-solid fa-trash"
                  onClick={() => removeFromCart(item.id)}
                ></i>
              </div>

              <div className="price-value">
                <h2>${item.price}</h2>
                <div className="value">
                  {/* Minus: sonni kamaytiradi, 1 dan pastga tushmaydi */}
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
                  {/* Plus: sonni oshiradi */}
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

        {/* Promo kod qo'llangan bo'lsagina ko'rinadi */}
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

        {/* Promo kod natijasi (qabul qilindi / topilmadi) */}
        {promoMsg && (
          <p className={promoMsg.ok ? 'promo-msg promo-ok' : 'promo-msg promo-bad'}>
            {t(promoMsg.key, { p: promoMsg.p })}
          </p>
        )}

        {/* Savat bo'sh bo'lsa buyurtma berib bo'lmaydi */}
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
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={20}
                  pattern="[0-9+()\-\s]{7,20}"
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

              {/* Yuborishda xato bo'lsa shu yerda ko'rinadi */}
              {orderError && (
                <p className="order-error" role="alert">
                  {t(orderError)}
                </p>
              )}

              <button type="submit" className="order-submit-btn" disabled={sending}>
                {sending ? t('orderSending') : t('submit')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Buyurtma muvaffaqiyatli yuborilgandan keyin chiqadigan oyna */}
      {orderDone && (
        <div className="order-modal-overlay" onClick={() => setOrderDone(null)}>
          <div
            className="order-modal order-success"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fa-solid fa-circle-check order-success-icon"></i>
            <h2>{t('orderOkTitle')}</h2>
            <p>{t('orderOkText')}</p>
            {orderDone.id && (
              <p className="order-success-id">
                {t('orderOkNumber')}: <b>#{orderDone.id}</b>
              </p>
            )}
            <button
              type="button"
              className="order-submit-btn"
              onClick={() => setOrderDone(null)}
            >
              {t('orderOkClose')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Savat;
