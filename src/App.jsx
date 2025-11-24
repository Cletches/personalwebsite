import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollToTop, PageLoader } from './components/common';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import NewsletterAdmin from './pages/NewsletterAdmin';
import { KONAMI_CODE } from './utils/constants';

/**
 * Main App component that integrates all sections
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Konami code easter egg
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === KONAMI_CODE[konamiIndex]) {
        const nextIndex = konamiIndex + 1;
        if (nextIndex === KONAMI_CODE.length) {
          setShowEasterEgg(true);
          setKonamiIndex(0);
          setTimeout(() => setShowEasterEgg(false), 3000);
        } else {
          setKonamiIndex(nextIndex);
        }
      } else {
        setKonamiIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIndex]);

  // Smooth scroll polyfill for older browsers
  useEffect(() => {
    if (!('scrollBehavior' in document.documentElement.style)) {
      import('scroll-behavior-polyfill');
    }
  }, []);

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-200">
          {/* Navigation */}
          <Navbar />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/newsletter" element={<NewsletterAdmin />} />
          </Routes>

          {/* Footer */}
          <Footer />

          {/* Scroll to top button */}
          <ScrollToTop />

          {/* Easter egg overlay */}
          {showEasterEgg && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center
              bg-black/80 backdrop-blur-sm animate-fade-in">
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-heading font-bold text-white mb-2">
                  You found the secret!
                </h2>
                <p className="text-gray-300">
                  You're clearly someone who pays attention to details. I like that.
                </p>
              </div>
            </div>
          )}
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
