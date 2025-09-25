import React, { useState } from 'react';
import './BookCard.css';

const BookCard = ({ book, onBorrowBook, onReturnBook }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleBorrow = () => {
    onBorrowBook(book.id);
  };

  const handleReturn = () => {
    onReturnBook(book.id);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className={`book-card ${!book.available ? 'borrowed' : ''}`}>
      <div className="book-image-container">
        {!imageLoaded && (
          <div className="image-placeholder">
            <span>📖</span>
          </div>
        )}
        {!imageError ? (
          <img
            src={book.image}
            alt={book.title}
            className={`book-image ${imageLoaded ? 'loaded' : ''}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="image-fallback">
            <span>📚</span>
            <p>Image not available</p>
          </div>
        )}
        <div className={`availability-badge ${book.available ? 'available' : 'borrowed'}`}>
          {book.available ? '✅ Available' : '❌ Borrowed'}
        </div>
      </div>
      
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-genre">{book.genre}</p>
        <p className="book-description">{book.description}</p>
        
        {!book.available && (
          <div className="borrowed-info">
            <p className="borrowed-by">Borrowed by: {book.borrowedBy}</p>
            <p className="borrowed-date">Date: {new Date(book.borrowedDate).toLocaleDateString()}</p>
          </div>
        )}
      </div>
      
      <div className="book-actions">
        {book.available ? (
          <button 
            className="borrow-btn"
            onClick={handleBorrow}
          >
            📚 Borrow Book
          </button>
        ) : (
          <div className="not-available">
            <span className="not-available-text">Not Available</span>
            {book.borrowedBy === 'John Doe' && (
              <button 
                className="return-btn"
                onClick={handleReturn}
              >
                📤 Return Book
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
