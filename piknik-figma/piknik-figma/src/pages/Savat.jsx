import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Savat.css';

const DISCOUNT = 0.2; // Chegirma -20%

function Savat() {
  // Savat ma'lumotlari va amallar CartContext dan keladi
  const { items, removeFromCart, increase, decrease, setQty, clearCart, subtotal } = useCart();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    ism: '',
    telefon: '',
    manzil: '',
    xabar: '',
  });

  // Narxlar savatdagi mahsulotlardan avtomatik hisoblanadi
  const discount = Math.round(subtotal * DISCOUNT);
  const total = subtotal - discount;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Telegram botga yuboriladigan tayyor matn (keyingi qadamda ishlatamiz)
  const buildOrderText = () =>
    [
      '🛒 Yangi buyurtma',
      `👤 Ism: ${formData.ism}`,
      `📞 Telefon: ${formData.telefon}`,
      `📍 Manzil: ${formData.manzil}`,
      `💬 Xabar: ${formData.xabar || '-'}`,
      '',
      ...items.map((i) => `• ${i.name} x${i.qty} = $${i.price * i.qty}`),
      '',
      `Oraliq jami: $${subtotal}`,
      `Chegirma (-20%): -$${discount}`,
      `Umumiy: $${total}`,
    ].join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: shu yerda buildOrderText() ni Telegram botga yuboramiz
    console.log(buildOrderText());

    setIsModalOpen(false);
    setFormData({ ism: '', telefon: '', manzil: '', xabar: '' });
    clearCart(); // buyurtmadan keyin savat tozalanadi
  };

  return (
    <div className="savat-buyurtma">
      <div className="savat-container">
        <h1 className="savat">Sizning savatingiz</h1>

        {/* Savat bo'sh bo'lsa xabar ko'rsatiladi */}
        {items.length === 0 && (
          <div className="savat-empty">
            <p>Savatingiz bo‘sh</p>
            <Link to="/mahsulotlar">Xarid qilishni boshlash</Link>
          </div>
        )}

        {/* Savatdagi har bir mahsulot uchun bitta qator */}
        {items.map((item) => (
          <div className="savat-chodir" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="chodir-info">
              <div className="h3-i">
                <h3>{item.name}</h3>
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
        <h1>Buyurtma xulosasi</h1>

        <div className="p-price">
          <p>Oraliq jami</p>
          <h3>${subtotal}</h3>
        </div>

        <div className="p-price2">
          <p>Chegirma (-20%)</p>
          <h3>-${discount}</h3>
        </div>

        <div className="p-price3">
          <p>Umumiy</p>
          <h3>${total}</h3>
        </div>

        <div className="input-btn">
          <div className="iinput">
            <i className="fa-solid fa-tags"></i>
            <input placeholder="Promo code qo’shing" type="text" />
          </div>

          <button type="button">Tekshirish</button>
        </div>

        {/* Savat bo'sh bo'lsa buyurtma berib bo'lmaydi */}
        <button
          type="button"
          disabled={items.length === 0}
          onClick={() => setIsModalOpen(true)}
        >
          Buyurtma berish <i className="fa-solid fa-arrow-right-long"></i>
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
              Buyurtma Berish Ma'lumotlarini
              <br />
              Kiriting
            </h2>

            <form className="order-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Isim va Familiya</label>
                <input
                  type="text"
                  name="ism"
                  placeholder="To'liq ism va familiyangizni kiriting"
                  value={formData.ism}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Telefon raqam</label>
                <input
                  type="number"
                  name="telefon"
                  placeholder="Telefon raqamingizni kiriting"
                  value={formData.telefon}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Manzil</label>
                <input
                  type="text"
                  name="manzil"
                  placeholder="Manzilingizni kiriting"
                  value={formData.manzil}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Xabar</label>
                <textarea
                  name="xabar"
                  placeholder="Qo'shimcha ma'lumot yoki talablaringizni yozing"
                  value={formData.xabar}
                  onChange={handleChange}
                  rows="4"
                ></textarea>
              </div>

              <button type="submit" className="order-submit-btn">
                Yuborish
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Savat;
