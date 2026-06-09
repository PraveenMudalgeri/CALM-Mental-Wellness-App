import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';
import Home from './pages/Home';

const App: React.FC = () => {
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);

  useEffect(() => {
    // Check if user has seen the welcome modal before
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
    if (hasSeenWelcome) {
      setShowWelcomeModal(false);
    }
  }, []);

  const handleCloseWelcomeModal = () => {
    setShowWelcomeModal(false);
    localStorage.setItem('hasSeenWelcome', 'true');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mood-tracker" element={<div>Mood Tracker</div>} />
            <Route path="/meditation" element={<div>Meditation</div>} />
            <Route path="/journal" element={<div>Journal</div>} />
            <Route path="/resources" element={<div>Resources</div>} />
          </Routes>
        </main>
        <Footer />
        <WelcomeModal isOpen={showWelcomeModal} onClose={handleCloseWelcomeModal} />
      </div>
    </Router>
  );
};

export default App; 