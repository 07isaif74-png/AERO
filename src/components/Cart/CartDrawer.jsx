import React from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { formatEGP } from '../../data/products.js';

export default function CartDrawer({ open, cart, onClose, onCheckout }) {
  return (
    <>
      <div className={`overlay${open ? ' show' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer${open ? ' open' : ''}`}>
        <div className="cart-head">
          <h3>Your Bag</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="cart-items">
          {cart.items.length === 0 ? (
            <div className="empty-cart">
              Your bag is empty.
              <br />
              Select a sneaker from the cabinet to begin.
            </div>
          ) : (
            cart.items.map((item) => (
              <div className="cart-item" key={item.key}>
                <div className="ci-info">
                  <div className="name">{item.name}</div>
                  <div className="meta">Size {item.size}</div>
                  <div className="qty-ctl">
                    <button onClick={() => cart.changeQty(item.key, -1)}>
                      <Minus size={12} />
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => cart.changeQty(item.key, 1)}>
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="remove-x" onClick={() => cart.removeItem(item.key)}>
                    Remove
                  </div>
                </div>
                <div className="ci-price">{formatEGP(item.price * item.qty)}</div>
              </div>
            ))
          )}
        </div>
        <div className="cart-foot">
          <div className="sum-row total">
            <span>Total</span>
            <span>{formatEGP(cart.subtotal)}</span>
          </div>
          <button
            className="checkout-btn"
            disabled={cart.items.length === 0}
            onClick={onCheckout}
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
