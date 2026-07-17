import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './Navbar';
import { removeItem, incrementQuantity, decrementQuantity } from './CartSlice';
import './CartItem.css';

function CartItem({ onHomeClick, onPlantsClick, onAboutClick, onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateItemTotal = (item) => item.price * item.quantity;

  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + calculateItemTotal(item), 0);

  const handleIncrement = (name) => dispatch(incrementQuantity(name));
  const handleDecrement = (name) => dispatch(decrementQuantity(name));
  const handleRemove = (name) => dispatch(removeItem(name));

  const handleCheckout = () => {
    alert('Checkout is coming soon! Thanks for shopping with Paradise Nursery.');
  };

  return (
    <div className="cart-page">
      <Navbar
        onHomeClick={onHomeClick}
        onPlantsClick={onPlantsClick}
        onCartClick={() => {}}
        onAboutClick={onAboutClick}
      />

      <div className="cart-content">
        <h1>Your Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty. Time to add some green to your life!</p>
            <button className="continue-shopping-btn" onClick={onContinueShopping}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.name}>
                  <div
                    className="cart-item-thumbnail"
                    style={{
                      backgroundColor:
                        item.category === 'Succulents'
                          ? '#a0552f'
                          : item.category === 'Aromatic Plants'
                          ? '#8a6d3b'
                          : '#3f6b52',
                    }}
                  >
                    <span>{item.image}</span>
                  </div>

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="unit-price">${item.price.toFixed(2)} each</p>
                  </div>

                  <div className="quantity-controls">
                    <button onClick={() => handleDecrement(item.name)} aria-label={`Decrease quantity of ${item.name}`}>
                      −
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button onClick={() => handleIncrement(item.name)} aria-label={`Increase quantity of ${item.name}`}>
                      +
                    </button>
                  </div>

                  <div className="cart-item-subtotal">
                    ${calculateItemTotal(item).toFixed(2)}
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => handleRemove(item.name)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <span>Total Amount</span>
              <span className="cart-total">${calculateTotalAmount().toFixed(2)}</span>
            </div>

            <div className="cart-actions">
              <button className="continue-shopping-btn" onClick={onContinueShopping}>
                Continue Shopping
              </button>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
