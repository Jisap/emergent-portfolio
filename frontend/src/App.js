import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <div className="App bg-slate-900 min-h-screen">
      <Header />
      <Hero />
      <Experience />
      <Skills />
      <Achievements />
      <CaseStudies />
      <Testimonials />
      <Education />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;