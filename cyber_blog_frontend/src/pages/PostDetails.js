import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setPost(data))
      .catch((err) => console.error("Fetch error:", err));
  }, [id]);

  if (!post)
    return (
      <main style={styles.main}>
        <p style={styles.loading}>Loading post...</p>
      </main>
    );

  return (
    <main style={styles.main}>
      <Link to="/" style={styles.backLink}>&larr; Back to Home</Link>
      <h1 style={styles.title}>{post.title}</h1>
      <pre style={styles.content}>{post.content}</pre>
    </main>
  );
}

const styles = {
  main: {
    padding: "2rem",
    maxWidth: "900px",
    margin: "0 auto",
  },
  loading: {
    fontStyle: "italic",
    color: "#060",
  },
  backLink: {
    display: "inline-block",
    marginBottom: "1rem",
    color: "#0f0",
    textDecoration: "none",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  content: {
    whiteSpace: "pre-wrap",
    fontSize: "1.1rem",
  },
};
