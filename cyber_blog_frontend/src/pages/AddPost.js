import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setErrorMsg("Both title and content are required.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post: { title, content } }),
      });

      if (!response.ok) {
        throw new Error("Failed to create post.");
      }

      navigate("/"); // Redirect to home after successful post
    } catch (error) {
      setErrorMsg(error.message);
    }
  };

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Add New Blog Post</h1>

      {errorMsg && <p style={styles.error}>{errorMsg}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title"
        />

        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          style={styles.textarea}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter post content"
          rows={10}
        />

        <button type="submit" style={styles.button}>
          Add Post
        </button>
      </form>
    </main>
  );
}

const styles = {
  main: {
    padding: "2rem",
    maxWidth: "600px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "1.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    marginBottom: "1rem",
    padding: "0.5rem",
    fontSize: "1rem",
    fontFamily: "'Courier New', monospace",
  },
  textarea: {
    marginBottom: "1.5rem",
    padding: "0.5rem",
    fontSize: "1rem",
    fontFamily: "'Courier New', monospace",
    resize: "vertical",
  },
  button: {
    backgroundColor: "#0f0",
    border: "none",
    color: "#000",
    padding: "0.75rem 1rem",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "1rem",
  },
  error: {
    color: "#f00",
    marginBottom: "1rem",
  },
};
