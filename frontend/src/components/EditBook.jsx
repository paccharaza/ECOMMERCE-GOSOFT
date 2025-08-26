import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // Import SweetAlert2 for nice alerts
import './Styles/EditBook.css'; // Import CSS file for EditBook

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null); // State for the new image file
  const [imageUrl, setImageUrl] = useState(''); // State for displaying current image URL
  const [category, setCategory] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/books/${id}`)
      .then(response => {
        const { title, author, description, price, imageUrl, category } = response.data;
        setBook(response.data);
        setTitle(title);
        setAuthor(author);
        setDescription(description);
        setPrice(price);
        setCategory(category); // Set category from response
        setImageUrl(imageUrl); // Set imageUrl to display current image
      })
      .catch(error => console.error(error));
  }, [id]);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]); // Update image state with selected file
    setImageUrl(URL.createObjectURL(e.target.files[0])); // Set imageUrl for preview
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('author', author);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category); // Append category to formData
      if (image) {
        formData.append('image', image);
      } else {
        formData.append('imageUrl', imageUrl); // Add existing imageUrl if no new image is selected
      }

      const result = await Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to save these changes?",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, save it!'
      });

      if (result.isConfirmed) {
        await axios.put(`http://localhost:5000/api/books/${id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        
        Swal.fire(
          'Saved!',
          'Your changes have been saved.',
          'success'
        );
        navigate('/home'); // Navigate to home page
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!book) return <div>Loading...</div>;

  return (
    <div className="edit-book">
      <h2>Edit Book</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required /> {/* Input for category */}
        
        {/* Display current image if available */}
        {imageUrl && (
          <div className="current-image">
            <img src={imageUrl} alt="Current Book" />
          </div>
        )}

        {/* Input for new image */}
        <input type="file" onChange={handleImageChange} />

        <div className="buttons">
          <button type="submit">Save Changes</button>
        </div>
      </form>
    </div>
  );
};

export default EditBook;
