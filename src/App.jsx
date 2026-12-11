import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TopBanner from './components/header/topbanner/Topxanner';
import Navbar from './components/header/navbar/Navbar';
import Footer from './components/footer/footer';
import Boshsahifa from './pages/boshsahifa';
import Mahsulotlar from './pages/Mahsulotlar';
import Aloqa from './pages/Aloqa';
import Blog from './pages/Blog';
import Savat from './pages/Savat';
import './App.css';

function App() {
  return (
    <div className="app-container">

      <TopBanner />


      <Navbar />


      <main>
        <Routes>
          <Route path="/" element={<Boshsahifa />} />
          <Route path="/mahsulotlar" element={<Mahsulotlar />} />
          <Route path="/aloqa" element={<Aloqa />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/savat" element={<Savat />} />
        </Routes>
      </main>

      <Footer />
    </div>


  );
}

export default App;