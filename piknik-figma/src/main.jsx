import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import './theme.css'; // tungi/kunduzgi rejim ranglari
import App from './App.jsx';
// Savat ma'lumotlarini butun saytga tarqatadigan provider
import { SettingsProvider } from './context/SettingsContext';
import { CartProvider } from './context/CartContext';
// Telefon/planshet moslashuvi: boshqa CSS larning ustidan ishlashi uchun ENG OXIRIDA ulanadi
import './responsive.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* CartProvider App ni o'raydi: Navbar, ProductCard va Savat bitta savatdan foydalanadi */}
      {/* SettingsProvider: til va rejim. U CartProvider dan TASHQARIDA turishi kerak */}
      <SettingsProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>
);