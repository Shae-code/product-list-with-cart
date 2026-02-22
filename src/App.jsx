import React, { useState, useEffect } from 'react';
import data from './data.json';
import './App.css';

function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const updateQty = (name, delta) => {
    setCart(prev => prev.map(item => 
      item.name === name ? { ...item, quantity: item.quantity + delta } : item
    ).filter(i => i.quantity > 0));
  };

  const removeFromCart = (name) => {
    setCart(prev => prev.filter(item => item.name !== name));
  };

  const totalCost = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      <main className="product-section">
        <h1>Desserts</h1>
        <div className="product-grid">
          {data.map((product) => {
            const itemInCart = cart.find(i => i.name === product.name);
            return (
              <div key={product.name} className="product-card">
                <div className="image-container">
                  <picture>
                    <source media="(min-width: 1024px)" srcSet={product.image.desktop} />
                    <source media="(min-width: 600px)" srcSet={product.image.tablet} />
                    <img 
                      src={product.image.mobile} 
                      alt={product.name} 
                      className={itemInCart ? 'active-border' : ''} 
                    />
                  </picture>

                  {!itemInCart ? (
                    <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                      <img src="/assets/images/icon-add-to-cart.svg" alt="" />
                      Add to Cart
                    </button>
                  ) : (
                    <div className="qty-selector">
                      <button onClick={() => updateQty(product.name, -1)} className="circle-btn">
                        <img src="/assets/images/icon-decrement-quantity.svg" alt="-" />
                      </button>
                      <span>{itemInCart.quantity}</span>
                      <button onClick={() => updateQty(product.name, 1)} className="circle-btn">
                        <img src="/assets/images/icon-increment-quantity.svg" alt="+" />
                      </button>
                    </div>
                  )}
                </div>
                <p className="category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="price">${product.price.toFixed(2)}</p>
              </div>
            );
          })}
        </div>
      </main>

      <aside className="cart-sidebar">
        <h2>Your Cart ({totalItems})</h2>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <img src="/assets/images/illustration-empty-cart.svg" alt="Empty Cart" />
            <p>Your added items will appear here</p>
          </div>
        ) : (
          <div className="cart-content">
            {cart.map(item => (
              <div key={item.name} className="cart-item">
                <div className="item-info">
                  <p className="item-name">{item.name}</p>
                  <p>
                    <span className="item-qty">{item.quantity}x</span>
                    <span className="item-price">@ ${item.price.toFixed(2)}</span>
                    <span className="item-subtotal">${(item.price * item.quantity).toFixed(2)}</span>
                  </p>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.name)}>
                  <img src="/assets/images/icon-remove-item.svg" alt="Remove" />
                </button>
              </div>
            ))}
            <div className="order-total">
              <span>Order Total</span>
              <strong>${totalCost.toFixed(2)}</strong>
            </div>
            <div className="carbon-neutral">
              <img src="/assets/images/icon-carbon-neutral.svg" alt="" />
              <p>This is a <strong>carbon-neutral</strong> delivery</p>
            </div>
            <button className="confirm-btn" onClick={() => setShowModal(true)}>Confirm Order</button>
          </div>
        )}
      </aside>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <img src="/assets/images/icon-order-confirmed.svg" className="conf-icon"alt="" />
            <h1>Order Confirmed</h1>
            <p className="subtext">We hope you enjoy your food!</p>
            <div className="summary-list">
              {cart.map(item => (
                <div key={item.name} className="summary-item">
                  <div className="summary-left">
                    <img src={item.image.thumbnail} className="modal-thumb"alt="" />
                    <div>
                      <p className="name">{item.name}</p>
                      <p><span className="qty">{item.quantity}x</span> @ ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <p className="total">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              <div className="summary-total">
                <span>Order Total</span>
                <strong>${totalCost.toFixed(2)}</strong>
              </div>
            </div>
            <button className="new-order-btn" onClick={() => {setCart([]); setShowModal(false);}}>
              Start New Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;