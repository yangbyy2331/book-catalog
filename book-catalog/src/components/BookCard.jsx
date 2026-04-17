import './BookCard.css'

const BookCard = ({ book, onAddToCart }) => {
  return (
    <div className="book-card">
      <div className="book-icon">📖</div>
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">{book.author}</p>
      <p className="book-price">{book.price} ₽</p>
      <button 
        className="add-to-cart-btn"
        onClick={() => onAddToCart(book)}
      >
        Добавить в корзину
      </button>
    </div>
  )
}

export default BookCard