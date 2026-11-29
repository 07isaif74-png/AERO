import React, { useState, useEffect } from 'react';
import { formatEGP } from '../../data/products.js';

export default function InfoPanel({ product, onAddToCart }) {
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setSize(null);
    setQty(1);
  }, [product.id]);

  function handleAdd() {
    if (!size) {
      setShake(true);
      setTimeout(() => setShake(false), 350);
      return;
    }
    onAddToCart(product, size, qty);
  }

  return (
    <div className="info-panel">
      {product.featured && <div className="badge">FEATURED</div>}
      <h2>{product.name}</h2>
      <div className="cat">
        {product.modelName} · {product.category}
        {!product.inStock && ' · Out of stock'}
      </div>
      <div className="price">{formatEGP(product.price)}</div>
      <p className="desc">{product.description}</p>

      <div className="row-label">COLORWAY</div>
      <div className="opt-row">
        {product.colorways.map((c) => (
          <span className="opt sel" key={c}>
            {c}
          </span>
        ))}
      </div>

      <div className={`row-label${shake ? ' shake' : ''}`}>SIZE (EU)</div>
      <div className="opt-row">
        {product.sizes.map((s) => (
          <button
            key={s}
            className={`opt${size === s ? ' sel' : ''}`}
            onClick={() => setSize(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="row-label">QUANTITY</div>
      <div className="qty-row">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
        <span>{qty}</span>
        <button onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
      </div>

      <button className="add-btn" disabled={!product.inStock} onClick={handleAdd}>
        {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
      </button>
    </div>
  );
}
