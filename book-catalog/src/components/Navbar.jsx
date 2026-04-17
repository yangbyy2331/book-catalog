import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📚 Каталог книг
        </Link>
        <Link to="/cart" className="nav-cart">
          🛒 Корзина
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  )
}

export default Navbar