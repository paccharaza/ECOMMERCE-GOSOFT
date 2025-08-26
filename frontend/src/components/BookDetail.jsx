import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../components/Styles/BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/books/${id}`)
      .then(response => setBook(response.data))
      .catch(error => console.error(error));
  }, [id]);

  const handleDelete = () => {
    axios.delete(`http://localhost:5000/api/books/${id}`)
      .then(() => {
        navigate('/home');
      })
      .catch(error => console.error(error));
  };

  const handleEdit = () => {
    navigate(`/books/${id}/edit`);
  };

  if (!book) return <div>Loading...</div>;

  return (
    <div className="book-detail">
      <div className="book-image-container">
        <img src={book.imageUrl} alt={book.title} className="book-image" />
      </div>
      <div className="book-details">
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Category:</strong> {book.category}</p>
        <p><strong>Description:</strong> {book.description}</p>
        <p>Price: ${book.price ? Number(book.price).toFixed(2) : '0.00'}</p>
        <div className="button-group">
          <button className="edit-button" onClick={handleEdit}>Edit</button>
          <button className="delete-button" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
