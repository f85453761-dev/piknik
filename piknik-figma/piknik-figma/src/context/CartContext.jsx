import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import './CartContext.css';

const CartContext = createContext(null);
const STORAGE_KEY = 'piknik-cart'; // localStorage dagi kalit nomi

// Sahifa ochilganda oldingi saqlangan savatni o'qib oladi
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  // items = [{ id, name, image, price, qty }, ...]
  const [items, setItems] = useState(loadCart);

  // Tepada chiqadigan yozuv (toast) matni; bo'sh bo'lsa yashirin
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  // Yozuvni 2.5 soniya ko'rsatib, keyin yashiradi
  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2500);
  };

  // Savat o'zgarganda localStorage ga saqlaydi (sahifa yangilansa yo'qolmaydi)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // ProductCard dagi savatcha iconkasi bosilganda ishlaydi.
  // Mahsulot allaqachon bor bo'lsa soni +1, yo'q bo'lsa yangi qo'shiladi.
  const addToCart = (product) => {
    showToast('Mahsulotingiz savatchaga tushdi ✓');
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Trash icon: mahsulotni savatdan butunlay o'chiradi
  const removeFromCart = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  // Plus tugmasi: sonini 1 ga oshiradi
  const increase = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );

  // Minus tugmasi: sonini 1 ga kamaytiradi, lekin 1 dan pastga tushmaydi
  const decrease = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i))
    );

  // Sonni qo'lda yozganda (input orqali). 1 dan kichik yoki noto'g'ri bo'lsa 1 bo'ladi.
  const setQty = (id, value) =>
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, Math.floor(Number(value)) || 1) } : i
      )
    );

  // Inputga qo'lda son yozilganda: 1 dan kichik bo'lsa 1 ga tenglanadi
  const setQty = (id, qty) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Number(qty) || 1) } : i))
    );

  // Buyurtma yuborilgandan keyin savatni tozalash uchun (Telegram qadamida kerak bo'ladi)
  const clearCart = () => setItems([]);

  // Oraliq jami narx
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  // Navbardagi nishonchada ko'rinadigan umumiy mahsulotlar soni
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, increase, decrease, setQty, clearCart, subtotal, count }}
    >
      {children}
      {/* Tepada chiqadigan yozuv; toast bo'sh bo'lmasa "show" klassi qo'shiladi */}
      <div className={`cart-toast ${toast ? 'show' : ''}`}>{toast}</div>
    </CartContext.Provider>
  );
}

// Boshqa komponentlarda: const { count, addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
