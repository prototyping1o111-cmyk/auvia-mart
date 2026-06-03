import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, ArrowRight, Sun, Moon, Instagram, Twitter, Facebook, LogIn, UserPlus, Settings, LogOut } from 'lucide-react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { cn, PRODUCTS } from '../lib/utils';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const { cart, toggleCart, theme, toggleTheme } = useStore();
  const location = useLocation();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
    setIsAccountOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setIsAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 glass border-b-2 border-foreground/10 transition-all duration-500">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display text-xl md:text-2xl tracking-tighter font-extrabold group relative">
          AUVIA<span className="text-accent group-hover:animate-pulse">.</span>MART
          <div className="absolute -bottom-1 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-700 ease-[0.16,1,0.3,1]" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-10 h-full">
          <div 
            className="h-full flex items-center"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <Link
              to="/shop"
              className="relative font-mono text-[10px] tracking-[0.4em] uppercase h-full flex items-center group font-extrabold"
            >
              SHOP
              <motion.span 
                className="absolute bottom-0 left-0 h-[4px] bg-accent"
                initial={{ width: 0 }}
                animate={{ width: isMegaMenuOpen ? '100%' : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </Link>
          </div>
          <Link to="/#collections" className="font-mono text-[10px] tracking-[0.4em] uppercase hover:text-accent transition-all duration-500 font-extrabold">COLLECTIONS</Link>
          <Link to="/#about" className="font-mono text-[10px] tracking-[0.4em] uppercase hover:text-accent transition-all duration-500 font-extrabold">ABOUT</Link>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-2">
          <button 
            onClick={toggleTheme}
            className="p-2 md:p-3 hover:bg-foreground hover:text-background transition-all duration-500 group rounded-none"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          <button className="p-2 md:p-3 hover:bg-foreground hover:text-background transition-all duration-500 group rounded-none">
            <Search size={20} className="group-hover:scale-110 transition-transform duration-500" />
          </button>
  
          <div className="relative" ref={accountRef}>
            <button 
              onClick={() => setIsAccountOpen(!isAccountOpen)}
              className={cn(
                "p-2 md:p-3 hover:bg-foreground hover:text-background transition-all duration-500 group rounded-none",
                isAccountOpen && "bg-foreground text-background"
              )}
            >
              <User size={20} className="group-hover:scale-110 transition-transform duration-500" />
            </button>
            
            <AnimatePresence>
              {isAccountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 mt-4 w-64 bg-background border-2 border-foreground shadow-brutalist p-2 z-50 overflow-hidden"
                >
                  <div className="p-4 border-b-2 border-foreground/5 mb-2">
                    <p className="font-mono text-[9px] text-foreground/40 uppercase tracking-[0.6em] font-extrabold">USER_SESSION</p>
                  </div>
                  <div className="space-y-1">
                    <Link to="/login" className="flex items-center justify-between p-3 hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-display text-lg tracking-tighter uppercase group font-extrabold">
                      <div className="flex items-center space-x-3">
                        <LogIn size={16} />
                        <span>SIGN_IN</span>
                      </div>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                    <Link to="/register" className="flex items-center justify-between p-3 hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-display text-lg tracking-tighter uppercase group font-extrabold">
                      <div className="flex items-center space-x-3">
                        <UserPlus size={16} />
                        <span>SIGN_UP</span>
                      </div>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                    <div className="h-px bg-foreground/10 my-2" />
                    <Link to="/account" className="flex items-center justify-between p-3 hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-display text-lg tracking-tighter uppercase group font-extrabold">
                      <div className="flex items-center space-x-3">
                        <Settings size={16} />
                        <span>PROFILE</span>
                      </div>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                    <button className="w-full flex items-center justify-between p-3 hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-display text-lg tracking-tighter uppercase text-left group font-extrabold">
                      <div className="flex items-center space-x-3">
                        <LogOut size={16} />
                        <span>LOGOUT</span>
                      </div>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={() => toggleCart(true)}
            className="p-2 md:p-3 hover:bg-foreground hover:text-background transition-all duration-500 relative group rounded-none"
          >
            <ShoppingBag size={20} className="group-hover:scale-110 transition-transform duration-500" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-accent text-accent-foreground text-[9px] font-extrabold flex items-center justify-center rounded-full border border-background shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className="lg:hidden p-2 md:p-3 hover:bg-foreground hover:text-background transition-all duration-500 rounded-none"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mega Menu */}
      <AnimatePresence>
        {isMegaMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
            className="absolute top-full left-0 w-full bg-background border-b-2 border-foreground/10 overflow-hidden hidden lg:block shadow-xl origin-top z-40"
          >
            <div className="max-w-[1800px] mx-auto p-12 grid grid-cols-5 gap-12 relative">
              <div className="space-y-8">
                <h3 className="font-mono text-[10px] tracking-[0.6em] text-foreground/30 uppercase font-extrabold">CATEGORIES</h3>
                <div className="flex flex-col space-y-4">
                  {['TOPS', 'BOTTOMS', 'OUTERWEAR', 'ACCESSORIES'].map((cat, i) => (
                    <motion.div
                      key={cat}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                    >
                      <Link 
                        to={`/shop?category=${cat}`} 
                        className="font-display text-4xl hover:text-accent transition-all duration-500 hover:translate-x-4 block uppercase tracking-tighter font-extrabold"
                      >
                        {cat}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="col-span-4">
                <h3 className="font-mono text-[10px] tracking-[0.6em] text-foreground/30 uppercase mb-8 font-extrabold">CURATED_DROPS</h3>
                <div className="grid grid-cols-4 gap-8">
                  {PRODUCTS.slice(0, 4).map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                    >
                      <Link to={`/shop/${p.id}`} className="group block space-y-4">
                        <div className="aspect-[3/4] overflow-hidden border border-foreground/5 group-hover:border-accent transition-all duration-700 relative shadow-sm">
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                          />
                          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <span className="font-display text-xl tracking-tighter leading-none block group-hover:text-accent transition-all duration-500 uppercase font-extrabold">{p.name}</span>
                            <span className="font-mono text-[10px] text-foreground/40 uppercase tracking-[0.4em] font-extrabold">PKR {p.price}</span>
                          </div>
                          <ArrowRight size={18} className="text-accent opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-background flex flex-col p-8 md:p-16"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-display text-4xl tracking-tighter font-extrabold">AUVIA<span className="text-accent">.</span>MART</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-12 h-12 flex items-center justify-center border-2 border-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col space-y-8">
              {['SHOP', 'COLLECTIONS', 'ABOUT', 'ACCOUNT'].map((name, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={name === 'SHOP' ? '/shop' : name === 'ACCOUNT' ? '/account' : `/#${name.toLowerCase()}`}
                    className="font-display text-6xl md:text-8xl tracking-tighter hover:text-accent transition-all duration-500 hover:translate-x-6 block uppercase font-extrabold"
                  >
                    {name}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-auto pt-16 border-t-2 border-foreground/5 flex flex-col md:flex-row justify-between items-end gap-12">
              <div className="space-y-8">
                <p className="font-mono text-[10px] tracking-[0.6em] text-foreground/30 uppercase font-extrabold">SOCIAL_CHANNELS</p>
                <div className="flex space-x-4">
                  {[Instagram, Twitter, Facebook].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 flex items-center justify-center border-2 border-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500 shadow-brutalist">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
              <p className="font-mono text-[9px] text-foreground/20 uppercase tracking-[0.6em] font-extrabold">©2026 AUVIA_MART</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};;
