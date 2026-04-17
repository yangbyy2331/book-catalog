import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BookCard from './components/BookCard'
import Cart from './components/Cart'
import './App.css'

// Начальные данные книг
const initialBooks = [
  { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 450 },
  { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', price: 380 },
  { id: 3, title: 'Война и мир', author: 'Лев Толстой', price: 650 },
  { id: 4, title: 'Анна Каренина', author: 'Лев Толстой', price: 520 },
  { id: 5, title: 'Евгений Онегин', author: 'Александр Пушкин', price: 320 },
  { id: 6, title: 'Мёртвые души', author: 'Николай Гоголь', price: 400 },
]

function App() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (book) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === book.id)
      if (existingItem) {
        return prevItems.map(item =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevItems, { ...book, quantity: 1 }]
    })
  }

  const removeFromCart = (bookId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== bookId))
  }

  const updateQuantity = (bookId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(bookId)
      return
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === bookId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  const getCartCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0)
  }

  return (
    <div className="app">
      <Navbar cartCount={getCartCount()} />
      <div className="container">
        <Routes>
          <Route path="/" element={
            <div className="books-grid">
              {initialBooks.map(book => (
                <BookCard
                  key={book.id}
                  book={book}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          } />
          <Route path="/cart" element={
            <Cart
              cartItems={cartItems}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          } />
        </Routes>
      </div>
    </div>
  )
}

export default App