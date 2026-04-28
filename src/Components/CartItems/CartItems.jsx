// src/components/CartItems/CartItems.jsx

import './CartItems.css';
import { useContext } from 'react';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../../Assets/cart_cross_icon.png';
import { Link } from 'react-router-dom';

const CartItems = () => {
  const { getTotalCartAmount, all_products, cartItems, removeFromCart, addToCart } =
    useContext(ShopContext);

  return (
    <div className="cart-page-container">
      <div className="cart-items-section">
        <h2 className="cart-heading">Your Shopping Cart</h2>
        <hr className="cart-divider" />
        <div className="cart-items-list">
          {all_products.map((product) => {
            if (cartItems[product.id] > 0) {
              return (
                <div key={product.id} className="cart-item-card">
                  <div className="item-details-left">
                    <img src={product.image} alt={product.name} className="item-image" />
                    <div className="item-info">
                      <h4 className="item-name">{product.name}</h4>
                      <p className="item-price">${product.new_price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="item-details-right">
                    <div className="item-quantity-control">
                      <button onClick={() => removeFromCart(product.id, 1)} className="quantity-btn">-</button>
                      <span className="item-quantity">{cartItems[product.id]}</span>
                      <button onClick={() => addToCart(product.id)} className="quantity-btn">+</button>
                    </div>
                    <p className="item-total-price">${(product.new_price * cartItems[product.id]).toFixed(2)}</p>
                    <button className="item-remove-btn" onClick={() => removeFromCart(product.id, 'all')}>
                      <img src={remove_icon} alt="Remove" />
                    </button>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>

      <div className="cart-summary-section">
        <div className="cart-summary-box">
          <h3 className="summary-heading">Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${getTotalCartAmount().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping Fee</span>
            <span className="free-shipping">Free</span>
          </div>
          <hr className="summary-divider-line" />
          <div className="summary-row total-row">
            <h3>Total</h3>
            <h3>${getTotalCartAmount().toFixed(2)}</h3>
          </div>
          <Link to="/checkout" className="checkout-link">
            <button className="checkout-btn">PROCEED TO CHECKOUT</button>
          </Link>
        </div>

        <div className="promo-code-box">
          <p className="promo-text">Have a promo code?</p>
          <div className="promo-input-group">
            <input type="text" placeholder="Enter promo code" className="promo-input" />
            <button className="apply-promo-btn">Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;