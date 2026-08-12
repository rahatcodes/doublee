import React, { useState, useEffect } from 'react';
import { products } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  const [activeProduct, setActiveProduct] = useState(products[0]);

  // Update CSS variables when active product changes
  useEffect(() => {
    const root = document.documentElement;
    const theme = activeProduct.theme;
    
    root.style.setProperty('--theme-light', theme.light);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-dark', theme.dark);
    
  }, [activeProduct]);

  return (
    <>
      <Navbar />
      <Hero 
        activeProduct={activeProduct} 
        setActiveProduct={setActiveProduct} 
        products={products} 
      />
      <Features />
      <Pricing />
      <Footer />
    </>
  );
}

export default App;
