// src/components/OrderConfirmation/OrderConfirmation.jsx

import { useLocation } from 'react-router-dom';
import './OrderConfirmation.css';
import { useContext } from 'react';
import { ShopContext } from '../../Context/ShopContext';
import logo from '../../Assets/logo.png';

const OrderConfirmation = () => {
  const { state: orderDetails } = useLocation();
  const { cartItems } = useContext(ShopContext);

  if (!orderDetails) {
    return (
      <div className="order-error">
        <p>No order details available. Please complete the checkout process first.</p>
      </div>
    );
  }

  const {
    fullName,
    phone,
    email,
    address,
    cityState,
    zipCode,
    orderItems,
    totalAmount,
  } = orderDetails;

  const handlePrint = () => {
    window.print();
  };
  
  // This is a placeholder for your backend API endpoint.
  // In a real application, you would make a request to this URL.
  const invoiceDownloadUrl = '/api/invoice/download'; 

  return (
    <div className="order-confirmation-container">
      {/* This new header will only show when printing */}
      <div className="invoice-header">
        <h1><img src={logo} alt="SHOPPER" /> SHOPPER</h1>
        <p>Order Confirmed!</p>
      </div>

      <div className="confirmation-header">
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase. A confirmation email has been sent to **<b style={{color: "red"}}>{email}</b>**.</p>
      </div>

      <div className="confirmation-grid">
        <section className="info-card shipping-info">
          <h2 className="card-title">Shipping Information</h2>
          <div className="info-item">
            <span className="info-label">Name:</span>
            <span className="info-value">{fullName}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Phone:</span>
            <span className="info-value">{phone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span className="info-value">{email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Address:</span>
            <span className="info-value">{address}, {cityState}, {zipCode}</span>
          </div>
        </section>

        <section className="info-card order-items-list">
          <h2 className="card-title">Order Items</h2>
          <div className="items-header">
            <p>Product</p>
            <p>Quantity</p>
            <p>Price</p>
          </div>
          <hr />
          {orderItems.map((item, index) => (
            <div className="item-row" key={index}>
              <p className="item-name">{item.name}</p>
              <p className="item-quantity">{cartItems[item.id]}</p>
              <p className="item-price">${item.new_price.toFixed(2)}</p>
            </div>
          ))}
          <div className="order-summary-footer">
            <div className="summary-row">
              <span className="summary-label">Subtotal</span>
              <span className="summary-value">${totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Shipping</span>
              <span className="summary-value">Free</span>
            </div>
            <div className="summary-row total-row">
              <span className="summary-label">Total Amount</span>
              <span className="summary-value">${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </section>
      </div>

      <div className="confirmation-actions">
        {/* Updated for proper download functionality */}
        <a href={invoiceDownloadUrl} download="invoice (SHOPPER).pdf" className="action-button download-btn">
          Download Invoice
        </a>
        <button onClick={handlePrint} className="action-button print-btn">
          Print
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;