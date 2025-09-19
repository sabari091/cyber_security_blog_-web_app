import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Cybersecurity Blog</h1>
      {posts.length === 0 ? (
        <p style={styles.loading}>Loading posts...</p>
      ) : (
        posts.map(({ id, title }) => (
          <Link key={id} to={`/posts/${id}`} style={styles.postPreview}>
            <h3>{title}</h3>
          </Link>
        ))
      )}
    </main>
  );
}

const styles = {
  main: {
    padding: "2rem",
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "2rem",
  },
  loading: {
    fontStyle: "italic",
    color: "#060",
  },
  postPreview: {
    borderLeft: "4px solid #0f0",
    padding: "1rem",
    marginBottom: "1rem",
    color: "#0f0",
    textDecoration: "none",
    boxShadow: "0 0 8px #0f0",
    display: "block",
    transition: "background-color 0.3s",
  },
};
