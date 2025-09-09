import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [id]);

  if (!post) return <p style={{ padding: '1rem' }}>Loading post...</p>;

  return (
    <div style={{ padding: '1rem' }}>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <h4>Tags:</h4>
      <ul>
        {post.tags.map(tag => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>
    </div>
  );
};

export default PostDetails;
