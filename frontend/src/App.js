import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';

function App() {
  return (
    <div className="App bg-slate-900 min-h-screen">
      <Header />
      <Hero />
      <Experience />
    </div>
  );
}

export default App;