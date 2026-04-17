import { Link } from 'react-router-dom'
import './Cart.css'

const Cart = ({ cartItems, onUpdateQuantity, onRemove }) => {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <h2>Корзина пуста</h2>
        <p>Добавьте книги из каталога</p>
        <Link to="/" className="continue-shopping-btn">
          Перейти в каталог
        </Link>
      </div>
    )
  }

  return (
    <div className="cart">
      <h1 className="cart-title">Корзина</h1>
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p>{item.author}</p>
              <p className="cart-item-price">{item.price} ₽</p>
            </div>
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              <button 
                onClick={() => onRemove(item.id)}
                className="remove-btn"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <span>Итого:</span>
        <span className="total-price">{totalPrice} ₽</span>
      </div>
    </div>
  )
}

export default Cart