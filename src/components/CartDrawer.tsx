import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const CartDrawer = () => {
  const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart } = useStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => toggleCart(false)}
            className="fixed inset-0 bg-black/95 z-[100] backdrop-blur-2xl"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-background z-[101] border-l-2 border-foreground/10 flex flex-col shadow-2xl"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-accent/20 z-10" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-accent/20 z-10" />

            <div className="p-8 md:p-12 border-b-2 border-foreground/5 flex items-center justify-between glass sticky top-0 z-20">
              <div className="flex items-center space-x-4">
                <h2 className="text-4xl md:text-5xl font-display tracking-tighter uppercase leading-none font-extrabold">YOUR_BAG</h2>
                <div className="bg-accent text-accent-foreground px-4 py-1 font-mono text-sm font-extrabold skew-x-[-10deg] shadow-sm">
                  <span className="inline-block skew-x-[10deg]">{cart.length}</span>
                </div>
              </div>
              <button 
                onClick={() => toggleCart(false)} 
                className="w-10 h-10 flex items-center justify-center bg-background border-2 border-foreground/10 hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500 group shadow-sm"
              >
                <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-32 h-32 border-4 border-foreground/5 flex items-center justify-center mb-8 opacity-20"
                  >
                    <ShoppingBag size={64} />
                  </motion.div>
                  <p className="font-mono text-[9px] text-foreground/40 mb-12 uppercase tracking-[0.4em] leading-loose font-extrabold">
                    YOUR_BAG_IS_CURRENTLY_EMPTY.<br/>START_EXPLORING_THE_CATALOG.
                  </p>
                  <Link 
                    to="/shop" 
                    onClick={() => toggleCart(false)}
                    className="group relative bg-foreground text-background px-12 py-5 font-display text-2xl tracking-tighter overflow-hidden uppercase font-extrabold border-2 border-foreground hover:border-accent shadow-brutalist"
                  >
                    <span className="relative z-10">KEEP_SHOPPING</span>
                    <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-12">
                  {cart.map((item, idx) => (
                    <motion.div 
                      key={`${item.id}-${item.size}`} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05, duration: 0.5 }}
                      className="flex space-x-6 group relative pb-12"
                    >
                      <div className="w-32 h-44 bg-foreground/5 border border-foreground/5 overflow-hidden flex-shrink-0 relative shadow-sm">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <h3 className="font-display text-2xl tracking-tighter leading-none group-hover:text-accent transition-all duration-500 uppercase font-extrabold">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.id, item.size)}
                              className="text-foreground/20 hover:text-accent transition-all duration-500 p-2"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="flex items-center space-x-6">
                            <div className="flex flex-col">
                              <span className="font-mono text-[8px] text-foreground/30 uppercase tracking-[0.3em] mb-1 font-extrabold">SIZE</span>
                              <span className="font-mono text-sm font-extrabold uppercase tracking-widest">{item.size}</span>
                            </div>
                            <div className="h-8 w-px bg-foreground/10" />
                            <div className="flex flex-col">
                              <span className="font-mono text-[8px] text-foreground/30 uppercase tracking-[0.3em] mb-1 font-extrabold">PRICE</span>
                              <span className="font-mono text-sm font-extrabold uppercase tracking-widest">PKR {item.price}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-end mt-6">
                          <div className="flex items-center border border-foreground/10 h-10 bg-background shadow-sm">
                            <button 
                              onClick={() => updateQuantity(item.id, item.size, -1)}
                              className="w-10 h-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-10 text-center font-mono text-sm font-extrabold border-x border-foreground/10 h-full flex items-center justify-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.size, 1)}
                              className="w-10 h-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <div className="text-right">
                            <span className="font-mono text-[8px] text-foreground/30 uppercase tracking-[0.3em] mb-1 block font-extrabold">TOTAL</span>
                            <p className="font-mono text-xl font-extrabold tracking-tighter text-accent">PKR {item.price * item.quantity}</p>
                          </div>
                        </div>
                      </div>
                      {/* Item Divider */}
                      <div className="absolute bottom-0 left-0 w-full h-px bg-foreground/5" />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 md:p-12 border-t-2 border-foreground/5 glass">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.5em] uppercase text-foreground/40 mb-2 block font-extrabold">ORDER_SUBTOTAL</span>
                    <span className="font-mono text-4xl font-extrabold tracking-tighter">PKR {subtotal}</span>
                  </div>
                  <p className="font-mono text-[8px] tracking-[0.3em] text-foreground/30 uppercase text-right leading-relaxed font-extrabold">
                    TAXES_AND_SHIPPING<br/>CALCULATED_AT_CHECKOUT
                  </p>
                </div>
                <Link 
                  to="/checkout"
                  onClick={() => toggleCart(false)}
                  className="group relative w-full bg-foreground text-background font-display text-3xl py-8 flex items-center justify-center tracking-tighter overflow-hidden font-extrabold uppercase border-2 border-foreground hover:border-accent shadow-brutalist"
                >
                  <span className="relative z-10 flex items-center">
                    PROCEED_TO_CHECKOUT <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform duration-500" size={24} />
                  </span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
