import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { RotateCcw, Plus, Minus, Maximize } from 'lucide-react';

import Nav from './components/Navigation/Nav.jsx';
import Cabinet from './components/Cabinet/Cabinet.jsx';
import CabinetSidePanel from './components/Cabinet/CabinetSidePanel.jsx';
import Viewer from './components/SneakerViewer/Viewer.jsx';
import InfoPanel from './components/ProductInfo/InfoPanel.jsx';
import CartDrawer from './components/Cart/CartDrawer.jsx';
import Checkout from './components/Checkout/Checkout.jsx';
import { PRODUCTS } from './data/products.js';
import { useCart } from './hooks/useCart.js';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const cart = useCart();
  const viewerRef = useRef();
  const cabinetWrapRef = useRef();
  const viewerWrapRef = useRef();
  const introRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(introRef.current, { opacity: 1, letterSpacing: '0.2em', duration: 0.6 })
      .to(introRef.current.parentNode, {
        opacity: 0,
        duration: 0.5,
        delay: 1.1,
        onComplete: () => setIntroDone(true),
      });
  }, []);

  function selectSneaker(id) {
    setSelectedId(id);
    gsap.fromTo(
      viewerWrapRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }

  function backToCabinet() {
    setSelectedId(null);
  }

  const product = PRODUCTS.find((p) => p.id === selectedId);

  return (
    <div className="app">
      {!introDone && (
        <div className="intro">
          <h1 ref={introRef}>AERO</h1>
        </div>
      )}

      <Nav cartCount={cart.count} onCartClick={() => setCartOpen(true)} />

      {!selectedId && (
        <div className="stage" ref={cabinetWrapRef}>
          <Cabinet onSelect={selectSneaker} selectedId={selectedId} />
        </div>
      )}

      {selectedId && product && (
        <div className="viewer-view" ref={viewerWrapRef}>
          <button className="pill back-btn" onClick={backToCabinet}>
            ← Cabinet
          </button>

          <Viewer ref={viewerRef} product={product} />

          <div className="viewer-controls">
            <button className="icon-btn" onClick={() => viewerRef.current?.reset()} title="Reset view">
              <RotateCcw size={16} />
            </button>
            <button className="icon-btn" onClick={() => viewerRef.current?.zoomIn()} title="Zoom in">
              <Plus size={16} />
            </button>
            <button className="icon-btn" onClick={() => viewerRef.current?.zoomOut()} title="Zoom out">
              <Minus size={16} />
            </button>
            <button
              className="icon-btn"
              title="Fullscreen"
              onClick={() => document.documentElement.requestFullscreen?.()}
            >
              <Maximize size={16} />
            </button>
          </div>

          <CabinetSidePanel selectedId={selectedId} onSelect={selectSneaker} />

          <InfoPanel
            product={product}
            onAddToCart={(p, size, qty) => cart.addItem(p, size, qty)}
          />
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {checkoutOpen && (
        <Checkout
          cart={cart}
          onBack={() => {
            setCheckoutOpen(false);
            setCartOpen(true);
          }}
          onDone={() => {
            setCheckoutOpen(false);
            setSelectedId(null);
          }}
        />
      )}
    </div>
  );
}
