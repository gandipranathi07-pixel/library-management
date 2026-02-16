import React from "react";

function BookList({ books, removeBook }) {
  return (
    <div className="book-list">
      {books.map((book) => (
        <div className="book-card" key={book.id}>
          <div>
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
          </div>
          <button
            onClick={() => removeBook(book.id)}
            className="remove-btn"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookList;
