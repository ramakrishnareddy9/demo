import React from 'react';
import BookCard from '../BookCard/BookCard';
import './BookList.css';

const BookList = ({ books, onBorrowBook, onReturnBook, searchTerm }) => {
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredBooks.length === 0) {
    return (
      <div className="no-books">
        <div className="no-books-content">
          <span className="no-books-icon">📚</span>
          <h3>No books found</h3>
          <p>
            {searchTerm 
              ? `No books match your search for "${searchTerm}"`
              : "No books available in the library"
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="book-list">
      <div className="book-list-header">
        <h2>Available Books ({filteredBooks.length})</h2>
        <div className="book-stats">
          <span className="stat">
            📖 Available: {filteredBooks.filter(book => book.available).length}
          </span>
          <span className="stat">
            📋 Borrowed: {filteredBooks.filter(book => !book.available).length}
          </span>
        </div>
      </div>
      
      <div className="books-grid">
        {filteredBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            onBorrowBook={onBorrowBook}
            onReturnBook={onReturnBook}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;
