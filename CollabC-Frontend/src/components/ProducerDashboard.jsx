import { useState, useEffect } from 'react';
import axios from 'axios';

const ProducerDashboard = () => {
    const [beats, setBeats] = useState([]);
    const [title, setTitle] = useState('');
    const [file, setFile] = useState(null);

    const fetchBeats = async () => {
        const response = await axios.get('/api/artists/beats');
        setBeats(response.data);
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        formData.append('file', file);
        formData.append('producerId', "YOUR_PRODUCER_ID");
        await axios.post('/api/artists/upload-beat', formData);
        fetchBeats();
    };

    useEffect(() => {
        fetchBeats();
    }, []);

    return (
        <div>
            <h2>Producer Dashboard</h2>
            <form onSubmit={handleUpload}>
                <input type="text" placeholder="Title" onChange={e => setTitle(e.target.value)} required />
                <input type="file" onChange={e => setFile(e.target.files[0])} required />
                <button type="submit">Upload Beat</button>
            </form>
            <div>
                <h3>Your Beats</h3>
                {beats.map(beat => (
                    <div key={beat._id}>
                        <p>{beat.title}</p>
                        <audio controls>
                            <source src={beat.fileUrl} type="audio/mp3" />
                        </audio>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProducerDashboard;
