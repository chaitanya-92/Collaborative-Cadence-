import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', formData);
      const { userType,artistId, artistType, token } = response.data;

      // Store user data in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('userType', userType);
      if (artistType) {
        localStorage.setItem('artistType', artistType);
        localStorage.setItem('artistId', artistId);
      }
      
      // Navigate based on user type and artist type
      if (userType === 'normal') {
        navigate('/home');
      } else if (userType === 'artist') {
        if (artistType === 'lyricist') {
          navigate('/lyricist-dashboard');
        } else if (artistType === 'producer') {
          navigate('/producer-dashboard');
        }
      }
    } catch (err) {
      setError('Invalid email or password');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 rounded-lg shadow-lg max-w-md w-full bg-ccbg">
        <h2 className="text-2xl font-bold mb-6 text-center">Log In</h2>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border rounded text-black"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border rounded text-black"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-white text-ccnav py-2 px-4 rounded-md hover:bg-color3 hover:text-white transition duration-300"
          >
            {loading ? 'Logging In...' : 'Log In'}
          </button>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Don’t have an account?{' '}
          <a href="/signup" className="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
