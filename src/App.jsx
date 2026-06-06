import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import CinematicBg from './components/CinematicBg';
import Home        from './pages/Home';
import About       from './pages/About';
import Projects    from './pages/Projects';
import Contact     from './pages/Contact';
import './styles/globals.css';


function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"        element={<Home />}     />
        <Route path="/about"   element={<About />}    />
        <Route path="/projects"element={<Projects />} />
        <Route path="/contact" element={<Contact />}  />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CinematicBg />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <AnimatedRoutes />
      </main>
      <Footer />
    </BrowserRouter>
  );
}