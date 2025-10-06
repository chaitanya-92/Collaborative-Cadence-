// src/components/SignupArtist.js
import { useState } from 'react';
import axios from 'axios';

const SignupArtist = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        artistType: 'lyricist'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/api/artistRoutes/register', formData);
            alert(response.data.message);
        } catch (error) {
            console.error('Frontend Error:', error.response?.data?.message || error.message);
            alert('Error: ' + (error.response?.data?.message || 'Server error'));
        }
    };

    return (
        <div className="min-h-screen bg-[Homebg] flex items-center justify-center">
            <div className="bg-ccbg p-8 rounded-lg shadow-lg max-w-md w-full">
                <h2 className="text-4xl font-bold mb-6 text-center">Sign Up as an Artist</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="username" className="block text-cctxt1">Username</label>
                        <input
                            type="text" 
                            name="username"
                            placeholder="Username"
                            onChange={handleChange}
                            className="mt-1 px-4 py-2 border border-gray-300 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-cctxt1">Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            onChange={handleChange}
                            className="mt-1 px-4 py-2 border border-gray-300 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-cctxt1">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            onChange={handleChange}
                            className="mt-1 px-4 py-2 border border-gray-300 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="artistType" className="block text-cctxt1">Artist Type</label>
                        <select
                            name="artistType"
                            onChange={handleChange}
                            className="mt-1 px-4 py-2 border border-gray-300 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                            value={formData.artistType}
                        >
                            <option value="lyricist">Lyricist</option>
                            <option value="producer">Producer</option>
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-white text-ccnav py-2 px-4 rounded-md hover:bg-color3 hover:text-white transition duration-300"
                    >
                        Start Selling
                    </button>
                </form>
                <p className="text-center text-gray-400 mt-4">
                    Already have an account?{" "}
                    <a href="#" className="text-white hover:underline">
                        Log in
                    </a>
                </p>
            </div>
        </div>
    );
};

export default SignupArtist;
