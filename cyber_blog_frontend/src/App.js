import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import PostDetails from "./pages/PostDetails";
import AddPost from "./pages/AddPost"; // new import
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <Link to="/" style={styles.navLink}>Home</Link>
        <Link to="/about" style={styles.navLink}>About</Link>
        <Link to="/add" style={styles.navLink}>Add Post</Link> {/* new nav link */}
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path="/add" element={<AddPost />} /> {/* new route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer style={styles.footer}>
        <p>© 2025 Cybersecurity Blog — Keep your secrets safe.</p>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "'Courier New', Courier, monospace",
    backgroundColor: "#121212",
    color: "#0f0",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  nav: {
    padding: "1rem 2rem",
    borderBottom: "2px solid #0f0",
    display: "flex",
    gap: "2rem",
  },
  navLink: {
    color: "#0f0",
    textDecoration: "none",
    fontWeight: "bold",
    letterSpacing: "0.1em",
  },
  footer: {
    marginTop: "auto",
    padding: "1rem",
    borderTop: "1px solid #0f0",
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#060",
  },
};
