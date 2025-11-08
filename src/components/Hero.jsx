import React from "react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-left">
          <h1>We build smart web experiences</h1>
          <p>Responsive, accessible, and delightful UI — handcrafted using React.</p>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
        <div className="hero-right">
          {/* Placeholder box for illustration or image */}
          <div className="hero-card">Design preview</div>
        </div>
      </div>
    </section>
  );
}
