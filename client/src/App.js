import React from "react";
import Navbar from "./Navbar";
import "./styles.css";

function App() {
  return (
    <div>
      <Navbar />

      <section id="home" className="section">Home Section</section>
      <section id="about" className="section">About Section</section>
      <section id="services" className="section">Services Section</section>
      <section id="contact" className="section">Contact Section</section>
    </div>
  );
}

export default App;
