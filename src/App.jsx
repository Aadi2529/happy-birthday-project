import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import MusicPlayer from './components/birthday/MusicPlayer.jsx';
import Home from './pages/Home.jsx';
import Intro from './pages/Intro.jsx';
import Birthday from './pages/Birthday.jsx';
import Memories from './pages/Memories.jsx';
import TimelinePage from './pages/TimelinePage.jsx';
import Messages from './pages/Messages.jsx';
import Surprise from './pages/Surprise.jsx';
import Final from './pages/Final.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const location = useLocation();

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Global cinematic background */}
      <div className="app-background" aria-hidden="true" />

      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/birthday" element={<Birthday />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/surprise" element={<Surprise />} />
          <Route path="/final" element={<Final />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>

      <MusicPlayer />
      <Footer />
      <SpeedInsights />
    </div>
  );
}