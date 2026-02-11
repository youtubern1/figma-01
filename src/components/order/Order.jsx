import React from "react";
import "./Order.css";

const Order = ({ data }) => {
  const subTotal = data.items.reduce(
    (acc, item) => acc + item.price,
    0
  );

  const tax = subTotal * data.summary.taxRate;
  const total = subTotal + tax;

  return (
    <aside className="order">

     
      <div className="order-header">
        <h3>{data.header.title}</h3>
        <button className="clear-btn">
          {data.header.clearText}
        </button>
      </div>

     
      <div className="order-items">
        {data.items.map((item) => (
          <div key={item.id} className="order-item">
            <div className="item-image"></div>
            <div className="item-info">
              <p className="item-name">{item.name}</p>
              <span className="item-price">
                ${item.price}
              </span>
            </div>
          </div>
        ))}
      </div>

    
      <div className="promo-section">
        <p>{data.promo.label}</p>
        <button className="promo-btn">
          {data.promo.buttonText}
        </button>
      </div>

     
      <div className="summary">
        <div className="summary-row">
          <span>{data.summary.labels.subTotal}</span>
          <span>${subTotal.toFixed(2)}</span>
        </div>

        <div className="summary-row">
          <span>
            {data.summary.labels.tax} (
            {data.summary.taxRate * 100}%)
          </span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="summary-row total">
          <span>{data.summary.labels.total}</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

     
      <div className="payment-section">
        <p className="payment-title">
          {data.payment.title}
        </p>

        <div className="payment-methods">
          {data.payment.methods.map((method, index) => (
            <button key={index} className="method-btn">
              {method}
            </button>
          ))}
        </div>

        <button className="pay-btn">
          {data.payment.buttonText}
        </button>
      </div>

    </aside>
  );
};

export default Order;
