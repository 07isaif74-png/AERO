import React, { useState } from 'react';
import { formatEGP, makeOrderRef } from '../../data/products.js';

const FIELDS = [
  { key: 'name', label: 'FULL NAME', placeholder: 'Full name' },
  { key: 'phone', label: 'PHONE NUMBER', placeholder: '01xxxxxxxxx' },
  { key: 'email', label: 'EMAIL', placeholder: 'you@email.com', type: 'email' },
  { key: 'city', label: 'CITY', placeholder: 'Cairo' },
  { key: 'address', label: 'FULL ADDRESS', placeholder: 'Street, building, apartment' },
];

export default function Checkout({ cart, onBack, onDone }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
  });
  const [shake, setShake] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  function placeOrder() {
    const valid = Object.values(form).every((v) => v.trim() !== '');
    if (!valid) {
      setShake(true);
      setTimeout(() => setShake(false), 350);
      return;
    }
    const ref = makeOrderRef();
    setConfirmed(ref);
    cart.clear();
  }

  if (confirmed) {
    return (
      <div className="checkout-view">
        <div className="checkout-inner confirm-screen">
          <div className="check-icon">✓</div>
          <h2>Order Placed</h2>
          <p className="sub">
            This is a frontend demo — no real payment was processed. Structure
            this flow to plug into a payment provider on the backend.
          </p>
          <div className="order-ref">{confirmed}</div>
          <button className="pill wide" onClick={onDone}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-view">
      <div className={`checkout-inner${shake ? ' shake' : ''}`}>
        <h2>Checkout</h2>
        <p className="sub">Delivery details — payment is simulated for this demo.</p>

        {FIELDS.map((f) => (
          <div className="field" key={f.key}>
            <label>{f.label}</label>
            <input
              type={f.type || 'text'}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            />
          </div>
        ))}

        <div className="order-summary">
          {cart.items.map((i) => (
            <div className="sum-line" key={i.key}>
              <span>
                {i.name} · {i.size} ×{i.qty}
              </span>
              <span>{formatEGP(i.price * i.qty)}</span>
            </div>
          ))}
          <div className="sum-line grand">
            <span>Total</span>
            <span>{formatEGP(cart.subtotal)}</span>
          </div>
        </div>

        <button className="place-order-btn" onClick={placeOrder}>
          Place Order
        </button>
        <button className="pill wide" onClick={onBack}>
          Back to Bag
        </button>
      </div>
    </div>
  );
}
