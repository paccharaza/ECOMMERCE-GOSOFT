import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2'; // Import SweetAlert2 for nice alerts
import '../components/Styles/AddBook.css';

const AddBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('category', category);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('image', image);
    
    axios.post('http://localhost:5000/api/books', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
      .then(() => {
        console.log('Data sent to server successfully:');
        console.log('Title:', title);
        console.log('Author:', author);
        console.log('Category:', category);
        console.log('Description:', description);
        console.log('Price:', price);
        console.log('Image:', image);


        setTitle('');
        setAuthor('');
        setDescription('');
        setPrice('');
        setCategory('');
        setImage(null);
        setError(null);


        document.getElementById('imageInput').value = '';


        Swal.fire({
          icon: 'success',
          title: 'Book added successfully!',
          showConfirmButton: false,
          timer: 1500
        });
      })
      .catch(error => {
        console.error(error);
        setError(error.response?.data || 'An error occurred');
      });
  };

  return (
    <form className="add-book" onSubmit={handleSubmit}>
      <h2>Add a New Book</h2>
      {error && <p className="error">{error}</p>}
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
      <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
      <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
      <input type="file" id="imageInput" onChange={handleImageChange} required />
      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBook;
