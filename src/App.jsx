import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import BookList from './components/BookList/BookList';
import Profile from './components/Profile/Profile';
import booksData from './data/books.json';
import userHistoryData from './data/userHistory.json';
import './App.css';

function App() {
  const [books, setBooks] = useState(booksData);
  const [userHistory, setUserHistory] = useState(userHistoryData);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [showProfile, setShowProfile] = useState(false);

  // Apply theme on mount and when theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Save books data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('booksData', JSON.stringify(books));
  }, [books]);

  // Save user history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('userHistoryData', JSON.stringify(userHistory));
  }, [userHistory]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const handleBorrowBook = (bookId) => {
    const currentDate = new Date().toISOString().split('T')[0];
    
    // Update books data
    setBooks(prevBooks => 
      prevBooks.map(book => 
        book.id === bookId 
          ? { ...book, available: false, borrowedBy: 'John Doe', borrowedDate: currentDate }
          : book
      )
    );

    // Add to user history
    const book = books.find(b => b.id === bookId);
    if (book) {
      const newHistoryItem = {
        id: Date.now(),
        bookId: book.id,
        bookTitle: book.title,
        author: book.author,
        borrowedDate: currentDate,
        returnedDate: null,
        status: 'borrowed'
      };
      
      setUserHistory(prevHistory => [newHistoryItem, ...prevHistory]);
    }
  };

  const handleReturnBook = (bookId) => {
    const currentDate = new Date().toISOString().split('T')[0];
    
    // Update books data
    setBooks(prevBooks => 
      prevBooks.map(book => 
        book.id === bookId 
          ? { ...book, available: true, borrowedBy: null, borrowedDate: null }
          : book
      )
    );

    // Update user history
    setUserHistory(prevHistory => 
      prevHistory.map(item => 
        item.bookId === bookId && item.status === 'borrowed'
          ? { ...item, returnedDate: currentDate, status: 'returned' }
          : item
      )
    );
  };

  const handleProfileClick = () => {
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <Header 
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
        onProfileClick={handleProfileClick}
      />
      
      <main className="main-content">
        <div className="container">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            onClearSearch={handleClearSearch}
          />
          
          <BookList 
            books={books}
            onBorrowBook={handleBorrowBook}
            onReturnBook={handleReturnBook}
            searchTerm={searchTerm}
          />
        </div>
      </main>

      {showProfile && (
        <Profile 
          userHistory={userHistory}
          onClose={handleCloseProfile}
        />
      )}
    </div>
  );
}

export default App;
