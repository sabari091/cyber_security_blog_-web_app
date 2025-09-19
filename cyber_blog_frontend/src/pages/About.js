import React from "react";

export default function About() {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>About This Blog</h1>
      <p>
        This cybersecurity blog shares the latest insights, tips, and tutorials from the hacker community. It is built with React and Ruby on Rails, using PostgreSQL as the database.
      </p>
      <p>
        Stay secure, stay informed.
      </p>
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
    fontSize: "2rem",
    marginBottom: "1rem",
  },
};
