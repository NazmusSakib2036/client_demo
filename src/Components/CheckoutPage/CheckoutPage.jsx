// src/components/CheckoutPage/CheckoutPage.jsx

import './CheckoutPage.css';
import { useContext, useState } from 'react';
import { ShopContext } from '../../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const { getTotalCartAmount, all_products, cartItems } = useContext(ShopContext);
  const navigate = useNavigate();

  const [billingDetails, setBillingDetails] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    cityState: '',
    zipCode: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBillingDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
  };

  const handlePlaceOrder = () => {
    const orderDetails = {
      ...billingDetails,
      orderItems: all_products.filter((e) => cartItems[e.id] > 0),
      totalAmount: getTotalCartAmount(),
    };

    // Navigate to the Order Confirmation page with order details
    navigate('/order-confirmation', { state: orderDetails });
  };

  return (
    <div className="checkout-page">
      <div className="billing-section">
        <h2 className="section-title">Billing Details</h2>
        <form className="billing-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name*</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              onChange={handleInputChange}
              value={billingDetails.fullName}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone*</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                onChange={handleInputChange}
                value={billingDetails.phone}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email*</label>
              <input
                type="email"
                id="email"
                name="email"
                onChange={handleInputChange}
                value={billingDetails.email}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="address">Address*</label>
            <input
              type="text"
              id="address"
              name="address"
              onChange={handleInputChange}
              value={billingDetails.address}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cityState">City/State*</label>
              <input
                type="text"
                id="cityState"
                name="cityState"
                onChange={handleInputChange}
                value={billingDetails.cityState}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="zipCode">Zip Code*</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                onChange={handleInputChange}
                value={billingDetails.zipCode}
                required
              />
            </div>
          </div>
        </form>
      </div>

      <div className="order-summary-section">
        <div className="order-summary-card">
          <h2 className="section-title">Order Details</h2>
          <div className="order-items-list">
            {all_products.map((product) => {
              const quantity = cartItems[product.id];
              if (quantity > 0) {
                return (
                  <div key={product.id} className="order-item">
                    <img src={product.image} alt={product.name} className="item-image" />
                    <div className="item-info">
                      <p className="item-name">{product.name}</p>
                      <p className="item-price-qty">
                        ${product.new_price.toFixed(2)} x {quantity}
                      </p>
                    </div>

                  </div>
                );
              }
              return null;
            })}
          </div>
          <hr className="summary-divider" />
          <div className="price-details">
            <div className="price-row">
              <p>Subtotal</p>
              <p>${getTotalCartAmount().toFixed(2)}</p>
            </div>
            <div className="price-row">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr className="summary-divider" />
            <div className="price-row total-row">
              <h3>Total</h3>
              <h3>${getTotalCartAmount().toFixed(2)}</h3>
            </div>
          </div>
          <button onClick={handlePlaceOrder} className="place-order-btn">
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;