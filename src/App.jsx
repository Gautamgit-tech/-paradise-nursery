import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';

function App() {
  // page: 'landing' | 'products' | 'cart' | 'about'
  const [page, setPage] = useState('landing');

  const handleGetStartedClick = () => setPage('products');
  const handleHomeClick = () => setPage('landing');
  const handlePlantsClick = () => setPage('products');
  const handleCartClick = () => setPage('cart');
  const handleContinueShopping = () => setPage('products');
  const handleAboutClick = () => setPage('about');

  if (page === 'products') {
    return (
      <ProductList
        onHomeClick={handleHomeClick}
        onCartClick={handleCartClick}
        onPlantsClick={handlePlantsClick}
        onAboutClick={handleAboutClick}
      />
    );
  }

  if (page === 'cart') {
    return (
      <CartItem
        onHomeClick={handleHomeClick}
        onPlantsClick={handlePlantsClick}
        onAboutClick={handleAboutClick}
        onContinueShopping={handleContinueShopping}
      />
    );
  }

  if (page === 'about') {
    return (
      <AboutUs
        onHomeClick={handleHomeClick}
        onPlantsClick={handlePlantsClick}
        onCartClick={handleCartClick}
      />
    );
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <span className="landing-eyebrow">Grown with care, since day one</span>
        <h1 className="landing-title">
          Paradise Nursery
        </h1>
        <p className="landing-tagline">
          Welcome to Paradise Nursery, where every leaf tells a story. We hand-raise
          houseplants that clean your air, calm your space, and turn any room into a
          small patch of jungle. Explore our collection and find the plant that's
          waiting for you.
        </p>
        <button className="get-started-btn" onClick={handleGetStartedClick}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
