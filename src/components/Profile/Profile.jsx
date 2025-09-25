import React from 'react';
import './Profile.css';

const Profile = ({ userHistory, onClose }) => {
  const currentlyBorrowed = userHistory.filter(item => item.status === 'borrowed');
  const previouslyBorrowed = userHistory.filter(item => item.status === 'returned');

  return (
    <div className="profile-overlay">
      <div className="profile-modal">
        <div className="profile-header">
          <h2>📖 Borrowing History</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="profile-content">
          <div className="user-info">
            <div className="user-avatar">👤</div>
            <div className="user-details">
              <h3>John Doe</h3>
              <p>Library Member since 2023</p>
              <div className="user-stats">
                <span className="stat-item">
                  📚 Total Books: {userHistory.length}
                </span>
                <span className="stat-item">
                  📖 Currently Borrowed: {currentlyBorrowed.length}
                </span>
                <span className="stat-item">
                  ✅ Returned: {previouslyBorrowed.length}
                </span>
              </div>
            </div>
          </div>

          <div className="history-sections">
            {currentlyBorrowed.length > 0 && (
              <div className="history-section">
                <h3>📚 Currently Borrowed</h3>
                <div className="history-list">
                  {currentlyBorrowed.map(item => (
                    <div key={item.id} className="history-item current">
                      <div className="book-info">
                        <h4>{item.bookTitle}</h4>
                        <p>by {item.author}</p>
                      </div>
                      <div className="date-info">
                        <span className="borrowed-date">
                          Borrowed: {new Date(item.borrowedDate).toLocaleDateString()}
                        </span>
                        <span className="status borrowed">Currently Borrowed</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="history-section">
              <h3>📋 Reading History</h3>
              {previouslyBorrowed.length > 0 ? (
                <div className="history-list">
                  {previouslyBorrowed.map(item => (
                    <div key={item.id} className="history-item">
                      <div className="book-info">
                        <h4>{item.bookTitle}</h4>
                        <p>by {item.author}</p>
                      </div>
                      <div className="date-info">
                        <span className="borrowed-date">
                          Borrowed: {new Date(item.borrowedDate).toLocaleDateString()}
                        </span>
                        <span className="returned-date">
                          Returned: {new Date(item.returnedDate).toLocaleDateString()}
                        </span>
                        <span className="status returned">Returned</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-history">
                  <span className="no-history-icon">📚</span>
                  <p>No reading history yet. Start borrowing books to see your history here!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
