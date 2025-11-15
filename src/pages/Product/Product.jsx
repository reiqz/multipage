import React from 'react'
import { useCart } from '../../contexts/CartContext'
import './Product.css'

const Product = () => {
  const { addToCart, getProductCount, isInCart } = useCart()

  const products = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: (Math.random() * 100 + 10).toFixed(2),
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  }))

  return (
    <div className="product-page">
      <h1>Products ({getProductCount()})</h1>
      <div className="product-list">
        {products.map(product => (
          <div key={product.id} className="product-item">
            <div className="product-square"></div>
            <h3>{product.name}</h3>
            <p className="product-description">{product.description}</p>
            <p className="product-price">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              disabled={isInCart(product.id)}
              className={isInCart(product.id) ? 'added' : ''}
            >
              {isInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product
