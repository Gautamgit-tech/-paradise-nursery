import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './Navbar';
import { addItem } from './CartSlice';
import './ProductList.css';

const plantCategories = [
  {
    category: 'Air Purifying Plants',
    accent: '#3f6b52',
    plants: [
      { name: 'Snake Plant', price: 18, icon: '🪴' },
      { name: 'Peace Lily', price: 22, icon: '🌿' },
      { name: 'Spider Plant', price: 15, icon: '🌱' },
      { name: 'Areca Palm', price: 28, icon: '🌴' },
      { name: 'Rubber Plant', price: 24, icon: '🍃' },
      { name: 'Boston Fern', price: 20, icon: '🌿' },
    ],
  },
  {
    category: 'Aromatic Plants',
    accent: '#8a6d3b',
    plants: [
      { name: 'Lavender', price: 16, icon: '🌸' },
      { name: 'Rosemary', price: 12, icon: '🌿' },
      { name: 'Jasmine', price: 19, icon: '🌼' },
      { name: 'Eucalyptus', price: 21, icon: '🍃' },
      { name: 'Mint', price: 10, icon: '🌱' },
      { name: 'Basil', price: 9, icon: '🌿' },
    ],
  },
  {
    category: 'Succulents',
    accent: '#a0552f',
    plants: [
      { name: 'Echeveria', price: 14, icon: '🌵' },
      { name: 'Jade Plant', price: 17, icon: '🪴' },
      { name: 'Aloe Vera', price: 13, icon: '🌵' },
      { name: 'Haworthia', price: 11, icon: '🪴' },
      { name: 'String of Pearls', price: 15, icon: '🌿' },
      { name: 'Barrel Cactus', price: 18, icon: '🌵' },
    ],
  },
];

function ProductList({ onHomeClick, onCartClick, onPlantsClick, onAboutClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant, category) => {
    dispatch(
      addItem({
        name: plant.name,
        image: plant.icon,
        price: plant.price,
        category,
      }),
    );
  };

  return (
    <div className="product-list-page">
      <Navbar
        onHomeClick={onHomeClick}
        onPlantsClick={onPlantsClick}
        onCartClick={onCartClick}
        onAboutClick={onAboutClick}
      />

      <div className="product-list-header">
        <h1>Our Plant Collection</h1>
        <p>Browse by category and find the perfect green companion for your space.</p>
      </div>

      {plantCategories.map((cat) => (
        <section className="category-section" key={cat.category}>
          <h2 className="category-title" style={{ borderColor: cat.accent }}>
            {cat.category}
          </h2>
          <div className="plant-grid">
            {cat.plants.map((plant) => {
              const added = isInCart(plant.name);
              return (
                <div className="plant-card" key={plant.name}>
                  <div
                    className="plant-thumbnail"
                    style={{ backgroundColor: cat.accent }}
                  >
                    <span>{plant.icon}</span>
                  </div>
                  <h3 className="plant-name">{plant.name}</h3>
                  <p className="plant-price">${plant.price.toFixed(2)}</p>
                  <button
                    className={`add-to-cart-btn ${added ? 'added' : ''}`}
                    disabled={added}
                    onClick={() => handleAddToCart(plant, cat.category)}
                  >
                    {added ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
