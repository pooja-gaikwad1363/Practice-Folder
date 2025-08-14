import React from "react";

const Footer = () => {
  return (
    <footer style={{
      background: "#282c34",
      color: "#fff",
      padding: "16px 32px",
      textAlign: "center",
      position: "fixed",
      left: 0,
      bottom: 0,
      width: "100%"
    }}>
      © {new Date().getFullYear()} MyApp. All rights reserved.
    </footer>
  );
};

export default Footer;
