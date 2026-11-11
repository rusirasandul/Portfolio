import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import JarvisBot from './components/JarvisBot';
import CoffeeFab from './components/coffee/CoffeeFab';
import CoffeeWithMe from './pages/CoffeeWithMe';
import DateWithMe from './pages/DateWithMe';
import { StarkHudBackdrop } from './components/StarkHud';

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <StarkHudBackdrop />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Achievements />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CoffeeFab />
      <JarvisBot />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/coffeewithme"
        element={
          <>
            <CoffeeWithMe />
            <JarvisBot />
          </>
        }
      />
      <Route
        path="/datewithme"
        element={
          <>
            <DateWithMe />
            <JarvisBot />
          </>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
