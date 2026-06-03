import React, { useState } from 'react';
import { X, Plus, Minus, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, cn } from '../lib/utils';

export const ProductDrawer = () => {
  const { activeProductId, setActiveProduct, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find(p => p.id === activeProductId);

  const handleClose = () => {
    setActiveProduct(null);
    setSelectedSize(null);
    setQuantity(1);
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      {activeProductId && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/95 z-[110] backdrop-blur-2xl"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-5xl bg-background z-[111] border-l-2 border-foreground/10 flex flex-col md:flex-row overflow-hidden shadow-2xl"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-accent/20 z-20" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-accent/20 z-20" />

            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 z-30 w-10 h-10 flex items-center justify-center glass border border-foreground/10 hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500 group shadow-sm"
            >
              <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
            </button>

            <div className="w-full md:w-1/2 h-[40vh] md:h-full bg-foreground/5 relative overflow-hidden group md:border-r border-foreground/10">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="absolute bottom-8 left-8 glass text-foreground/80 font-mono text-[9px] px-4 py-2 uppercase tracking-[0.4em] font-extrabold shadow-sm">
                COLLECTION_S/S_26
              </div>
            </div>

            <div className="flex-1 p-8 md:p-16 overflow-y-auto no-scrollbar flex flex-col bg-background">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-8"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <span className="font-mono text-[9px] tracking-[0.6em] text-accent uppercase font-extrabold">{product.category}</span>
                  <div className="h-px flex-1 bg-foreground/10" />
                </div>
                <h2 className="text-4xl md:text-6xl font-display leading-[0.8] tracking-tighter uppercase mb-6 font-extrabold">{product.name}</h2>
                <div className="flex items-baseline space-x-4">
                  <span className="font-mono text-2xl font-extrabold tracking-tighter">PKR {product.price}</span>
                  <span className="font-mono text-[9px] text-foreground/30 uppercase tracking-[0.4em] font-extrabold">INC. ALL TAXES</span>
                </div>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="font-sans text-base text-foreground/60 mb-8 leading-relaxed max-w-xl font-medium"
              >
                {product.description}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mb-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-foreground/40 font-extrabold">SELECT_SIZE</span>
                  <button className="font-mono text-[9px] tracking-[0.4em] uppercase underline underline-offset-4 decoration-1 opacity-40 hover:opacity-100 transition-opacity font-extrabold">SIZE_GUIDE</button>
                </div>
                <div className="grid grid-cols-4 gap-px bg-foreground/10 border border-foreground/10 shadow-sm">
                  {['S', 'M', 'L', 'XL'].map((size) => {
                    const isAvailable = product.sizes.includes(size);
                    return (
                      <button
                        key={size}
                        disabled={!isAvailable}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "relative aspect-square flex items-center justify-center font-mono text-xs font-extrabold transition-all duration-300",
                          !isAvailable && "opacity-10 cursor-not-allowed overflow-hidden",
                          selectedSize === size ? "bg-accent text-accent-foreground" : "bg-background hover:bg-accent/5"
                        )}
                      >
                        {size}
                        {!isAvailable && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-[150%] h-[1px] bg-foreground rotate-45" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-auto space-y-6"
              >
                <div className="flex items-center border border-foreground/10 w-fit h-10 bg-background shadow-sm">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    className="w-10 h-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-extrabold border-x border-foreground/10 h-full flex items-center justify-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)} 
                    className="w-10 h-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (!selectedSize) return;
                    for(let i=0; i<quantity; i++) addToCart({...product, size: selectedSize});
                    handleClose();
                  }}
                  className={cn(
                    "group relative w-full bg-foreground text-background font-display text-2xl py-6 tracking-tighter overflow-hidden transition-all duration-700 font-extrabold uppercase border-2 border-foreground hover:border-accent shadow-brutalist",
                    !selectedSize && "opacity-50 cursor-not-allowed"
                  )}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {selectedSize ? (
                      <>ADD TO BAG <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-700" size={20} /></>
                    ) : 'SELECT_SIZE'}
                  </span>
                  {selectedSize && <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />}
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
