import React from 'react';
import Hero from '../components/header/hero/Hero';
import CategoryFilter from '../components/category/CategoryFilter';
import ProductCard from '../components/card/ProductCard';
import Mamnun from '../components/fikirlar/mamnun';
import Slide from '../components/fikirlar/slide';
import Savol from '../components/tez savollar/Savol';
import Accardion from './Accardion';

function Boshsahifa() {
  return (
    <>
      <Hero />
      <CategoryFilter />
      <ProductCard />
      <Savol/>
      <Accardion/>
      <Mamnun/>
      <Slide/>
      
    </>
  );
}

export default Boshsahifa;