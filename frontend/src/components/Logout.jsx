import React, { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:5000/users/logout', {}, {
          headers: {
            Authorization: token
          }
        });
        localStorage.removeItem('token');
        navigate('/login');
      } catch (error) {
        console.error('Logout error:', error);
      }
    };

    logout();
  }, [navigate]);

  return (
    <div>
      <p>Logging out...</p>
    </div>
  );
};

export default Logout;
