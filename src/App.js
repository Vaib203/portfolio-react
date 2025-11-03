import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Interests from './components/Interests';
import Footer from './components/Footer';
import Education from './components/Education';
import ContactForm from './components/ContactForm';
import './styles.css';

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Interests />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
