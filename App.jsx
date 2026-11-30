import React from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Work from './sections/Work';
import Services from './sections/Services';
import Tools from './sections/Tools';
import Recognition from './sections/Recognition';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import './index.css';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Services />
        <Tools />
        <Recognition />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
