import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" style={styles.link}>Back to Home</Link>
    </main>
  );
}

const styles = {
  main: {
    padding: "2rem",
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  link: {
    color: "#0f0",
    textDecoration: "none",
  },
};
