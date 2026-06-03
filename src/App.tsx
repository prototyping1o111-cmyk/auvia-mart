import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { ProductDrawer } from './components/ProductDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { Auth } from './pages/Auth';
import { Account } from './pages/Account';
import { Admin } from './pages/Admin';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from './store';
import { cn } from './lib/utils';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, scale: 0.98, skewX: '1deg' }}
      animate={{ opacity: 1, scale: 1, skewX: '0deg' }}
      exit={{ opacity: 0, scale: 1.02, skewX: '-1deg' }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const { theme } = useStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <Router>
      <ScrollToTop />
      <div className={cn(
        "min-h-screen flex flex-col selection:bg-accent selection:text-background",
        theme === 'dark' ? 'dark bg-background text-foreground' : 'bg-background text-foreground'
      )}>
        <Navbar />
        <CartDrawer />
        <ProductDrawer />
        
        <ErrorBoundary>
          <main className="flex-1">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
                <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
                <Route path="/shop/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
                <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
                <Route path="/login" element={<PageWrapper><Auth /></PageWrapper>} />
                <Route path="/register" element={<PageWrapper><Auth /></PageWrapper>} />
                <Route path="/account" element={<PageWrapper><Account /></PageWrapper>} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </AnimatePresence>
          </main>
        </ErrorBoundary>
      </div>
    </Router>
  );
}
