import React, { useEffect, useState } from 'react';
import { getPosts } from "./tempcompos/tempapi";  

const TempdataExtractor = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);   
  
  //Set post visible state
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    getPosts()
      .then((posts) => {
        setData(posts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setError("Failed to fetch posts.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const visiblePosts = data.slice(0,visibleCount);

  return (
    <div 
      style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", 
        gap: "1rem" 
      }}
    >
     {visiblePosts.map((post) => (
          <div 
            key={post.postId} 
            style={{ 
              border: "1px solid #ccc", 
              borderRadius: "8px", 
              padding: "1rem",
            }}
          >
            <h3>{post.name}</h3>
            <p>ID: {post.postId}</p>
          </div>
        ))}

      {visibleCount < data.length && (
        <button
          onClick={() => setVisibleCount(visibleCount + 1)} 
        >
          Load  Post
        </button>
      )}

    </div>
  );
};

export default TempdataExtractor;
