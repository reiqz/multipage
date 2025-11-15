import React from 'react'
import { useCart } from '../../contexts/CartContext'
import './Cart.css'

const Cart = () => {
  const { cart, getCartCount, removeFromCart } = useCart()

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0)

  return (
    <div className="cart-page">
      <div className="cart-count-badge">{getCartCount()}</div>
      <h1>Shopping Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="product-square"></div>
                <h3>{item.name}</h3>
                <p className="product-description">{item.description}</p>
                <p className="product-price">${item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <div className="item-total">
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <h2>Total: ${total.toFixed(2)}</h2>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
