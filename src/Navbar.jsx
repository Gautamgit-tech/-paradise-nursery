import React from 'react';
import { useSelector } from 'react-redux';
import './Navbar.css';

function Navbar({ onHomeClick, onPlantsClick, onCartClick, onAboutClick }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={onHomeClick}>
        <span className="nav-brand-icon">🌿</span> Paradise Nursery
      </div>
      <div className="nav-links">
        <span onClick={onHomeClick}>Home</span>
        <span onClick={onPlantsClick}>Plants</span>
        {onAboutClick && <span onClick={onAboutClick}>About Us</span>}
        <span className="nav-cart" onClick={onCartClick}>
          <span className="cart-icon" aria-label="Cart">🛒</span>
          Cart
          <span className="cart-count">{totalItems}</span>
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
