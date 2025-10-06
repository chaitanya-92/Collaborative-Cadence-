import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LyricistDashboard = () => {
    const [lyrics, setLyrics] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const artistId = localStorage.getItem('artistId');
    
    const fetchLyrics = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/artistRoutes/lyrics');
            setLyrics(response.data);
        } catch (error) {
            console.error('Error fetching lyrics:', error);
        }
    };
    
    const handleUpload = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/artistRoutes/upload-lyric', { title, content, artistId });
            fetchLyrics();
        } catch (error) {
            console.error('Error uploading lyric:', error);
        }
    };
    
    useEffect(() => {
        fetchLyrics();
        console.log('Lyrics:', lyrics); // This should show your lyrics in the console
    }, []);
    

    return (
        <div className="max-w-4xl mx-auto p-6 ccbg rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 ccnav1">Lyricist Dashboard</h2>
            <form onSubmit={handleUpload} className="mb-6 bg-white p-4 rounded-lg shadow">
                <input
                    type="text"
                    placeholder="Title"
                    className="w-full p-2 mb-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={e => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Content"
                    className="w-full p-2 mb-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={e => setContent(e.target.value)}
                    required
                ></textarea>
                <button type="submit" className="w-full  bg-ccnav py-2 px-4 rounded-md hover:bg-color3 hover:text-white transition duration-300">
                    Upload Lyric
                </button>
            </form>
            <div>
                <h3 className="text-xl font-semibold mb-3 ccnav1">Your Lyrics</h3>
                <div className="space-y-4">
                {lyrics.map(lyric => (
                        <div key={lyric._id} className="p-4 bg-white rounded-lg shadow">
                            <p className="font-bold text-gray-800">{lyric.title}</p>
                            {lyric.isSold ? (
                                <p className="text-red-500">Sold</p>
                            ) : (
                                <p className="text-gray-600">{lyric.content}</p>
                            )}
                        </div>
                    ))}
               
                </div>
            </div>
        </div>
    );
};

export default LyricistDashboard;
