import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ContactForm from "./components/ContactForm";
import "./styles/home.css";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-container">
        <Hero />
        <section id="contact" className="contact-section">
          <div className="container">
            <h2>Contact Us</h2>
            <p>Have a project or question? Send a message.</p>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} EZ Labs — Built with React</div>
      </footer>
    </div>
  );
}
