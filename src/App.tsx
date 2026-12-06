import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import JarvisBot from './components/JarvisBot';
import CoffeeFab from './components/coffee/CoffeeFab';
import CoffeeWithMe from './pages/CoffeeWithMe';
import DateWithMe from './pages/DateWithMe';

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Subtle warm ambient atmosphere */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[38rem] w-[38rem] rounded-full bg-accent/[0.05] blur-[160px]" />
        <div className="absolute bottom-0 right-0 h-[32rem] w-[32rem] rounded-full bg-white/[0.02] blur-[150px]" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Achievements />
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
