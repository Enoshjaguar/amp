import React from "react";

const Homepage = () => {
  // Inline styles
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f8f9fa",
      minHeight: "100vh",
      margin: 0,
      padding: 0,
    },
    navbar: {
      backgroundColor: "#4caf50",
      color: "#fff",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
      listStyleType: "none",
      margin: 0,
      padding: 0,
    },
    link: {
      color: "#fff",
      textDecoration: "none",
      fontWeight: "bold",
      cursor: "pointer",
    },
    content: {
      textAlign: "center",
      marginTop: "100px",
      padding: "0 20px",
    },
    heading: {
      fontSize: "36px",
      marginBottom: "20px",
      color: "#333",
    },
    paragraph: {
      fontSize: "18px",
      color: "#555",
    },
  };

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <div>ArtStack</div>
        <ul style={styles.navLinks}>
          <li><span style={styles.link}>Home</span></li>
          <li><span style={styles.link}>About</span></li>
          <li><span style={styles.link}>Contact</span></li>
        </ul>
      </nav>
      <div style={styles.content}>
        <h1 style={styles.heading}>Welcome to ArtStack!</h1>
        <p style={styles.paragraph}>
          This is a simple test homepage. You can navigate, explore, and test
          your login/signup workflow here.
        </p>
      </div>
    </div>
  );
};

export default Homepage;
