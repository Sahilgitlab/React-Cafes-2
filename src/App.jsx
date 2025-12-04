import React from 'react';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Menu from './sections/Menu';
import Chefs from './sections/Chefs';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <NavBar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Chefs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
