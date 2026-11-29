import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function Nav({ cartCount, onCartClick }) {
  return (
    <nav className="nav">
      <div>
        <div className="logo">AERO</div>
        <div className="slogan">MOVE BEYOND.</div>
      </div>
      <button className="icon-btn" onClick={onCartClick}>
        <ShoppingBag size={18} />
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </button>
    </nav>
  );
}
