import './homepage.css';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchBeats } from '../Redux/Features/beatsSlice';

const Beats = () => {
  const dispatch = useDispatch();
  const { items: beats, loading, error } = useSelector((state) => state.beats);

  useEffect(() => {
    dispatch(fetchBeats());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <section className="beats-section">
      <div className="section-header">
        <h2 className="section-title">Beats</h2>
      </div>
      <div className="beat-grid">
        {beats.map((beat) => (
          <div key={beat.id} className="beat-item">
            <img src={beat.image} alt={beat.title} />
            <h3>{beat.title}</h3>
            <p>{beat.producer}</p>
            <button className="cta">Listen Now</button>
          </div>
        ))}
      </div>
      <div className="btsecbtm">
        <Link to="/beats" className="view-all">View All</Link>
      </div>
    </section>
  );
};

export default Beats;
