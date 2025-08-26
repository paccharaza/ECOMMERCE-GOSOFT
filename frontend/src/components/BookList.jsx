import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BsPencilSquare, BsTrash } from 'react-icons/bs'; // Import pencil and trash icons from react-icons
import axios from 'axios'; // Import axios for making HTTP requests
import Swal from 'sweetalert2'; // Import SweetAlert2
import './Styles/BookList.css';

const BookList = ({ books, setBooks }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 8;

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook);

  const totalPages = Math.ceil(books.length / booksPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleDeleteBook = async (bookId) => {
    try {
      const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
      });

      if (result.isConfirmed) {
        await axios.delete(`http://localhost:5000/api/books/${bookId}`);
        console.log(`Deleted book with ID: ${bookId}`);
        Swal.fire(
          'Deleted!',
          'Your book has been deleted.',
          'success'
        );
        // Reload the page after successful deletion
        setBooks(prevBooks => prevBooks.filter(b => b.id !== bookId));
      }
    } catch (error) {
      console.error('Error deleting book:', error);
      Swal.fire(
        'Error!',
        'Failed to delete the book. Please try again.',
        'error'
      );
    }
  };
  console.log("Books:", books);

  return (
    <div className="book-list-container">
      <div className="book-list">
        {currentBooks.map(book => (
          <div key={book.id} className="book-item">
            <div className="book-image-container">
              <img src={book.imageUrl} alt={book.title} className="book-image" />
            </div>
            <div className="book-details">
              <h3>{book.title}</h3>
              <p>Price: ${book.price ? Number(book.price).toFixed(2) : '0.00'}</p>
              <Link to={`/books/${book.id}`} className="view-button">View</Link>
              <Link to={`/books/${book.id}/edit`} className="edit-icon">
                <BsPencilSquare />
              </Link>
              <button
                className="delete-icon"
                onClick={() => handleDeleteBook(book.id)}
              >
                <BsTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="pagination">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          aria-label="Previous Page"
        >
          ← Prev
        </button>
        <span> Page {currentPage} of {totalPages} </span>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          aria-label="Next Page"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default BookList;
