import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../lib/utils';
import { X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const activeCategory = searchParams.get('category');
  const activeSize = searchParams.get('size');
  const activeSort = searchParams.get('sort') || 'newest';

  const categories = ['ALL', 'TOPS', 'BOTTOMS', 'OUTERWEAR', 'ACCESSORIES'];
  const sizes = ['S', 'M', 'L', 'XL', 'OS'];

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    
    if (activeCategory && activeCategory !== 'ALL') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    if (activeSize) {
      result = result.filter(p => p.sizes.includes(activeSize));
    }

    if (activeSort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [activeCategory, activeSize, activeSort]);

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'ALL') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[300px] border-r-2 border-foreground/5 p-8 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto no-scrollbar bg-background relative">
        <div className="space-y-12">
          <div>
            <h3 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 mb-6 uppercase font-extrabold">CATEGORIES</h3>
            <div className="flex flex-col space-y-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => updateFilter('category', cat)}
                  className={cn(
                    "text-left font-display text-2xl tracking-tighter transition-all duration-300 hover:pl-2 group flex items-center font-extrabold uppercase",
                    (activeCategory === cat || (!activeCategory && cat === 'ALL')) 
                      ? "text-accent" 
                      : "text-foreground/40 hover:text-foreground"
                  )}
                >
                  <span className={cn(
                    "w-0 h-1 bg-accent mr-0 transition-all duration-300 group-hover:w-4 group-hover:mr-2",
                    (activeCategory === cat || (!activeCategory && cat === 'ALL')) && "w-4 mr-2"
                  )} />
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 mb-6 uppercase font-extrabold">SIZING</h3>
            <div className="grid grid-cols-3 gap-px bg-foreground/10 border border-foreground/10 shadow-sm">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => updateFilter('size', activeSize === size ? null : size)}
                  className={cn(
                    "aspect-square flex items-center justify-center font-mono text-[10px] transition-all duration-300 font-extrabold",
                    activeSize === size 
                      ? "bg-accent text-accent-foreground" 
                      : "bg-background hover:bg-accent/5"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 mb-6 uppercase font-extrabold">SORT_BY</h3>
            <div className="flex flex-col space-y-2">
              {[
                { label: 'NEWEST', value: 'newest' },
                { label: 'PRICE: LOW-HIGH', value: 'price-low' },
                { label: 'PRICE: HIGH-LOW', value: 'price-high' }
              ].map((sort) => (
                <button
                  key={sort.value}
                  onClick={() => updateFilter('sort', sort.value)}
                  className={cn(
                    "text-left font-mono text-[9px] tracking-[0.4em] py-3 border-b-2 border-transparent transition-all duration-300 uppercase font-extrabold",
                    activeSort === sort.value 
                      ? "border-accent text-accent" 
                      : "text-foreground/40 hover:text-foreground hover:border-foreground/10"
                  )}
                >
                  {sort.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 lg:p-16 bg-background/50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 relative">
          <div>
            <h1 className="text-5xl md:text-7xl font-display tracking-tighter leading-[0.8] uppercase font-extrabold">
              {activeCategory || 'CATALOG'}
            </h1>
            <div className="flex items-center space-x-4 mt-6">
              <div className="h-px w-16 bg-accent" />
              <p className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 uppercase font-extrabold">
                {filteredProducts.length} ARTICLES_AVAILABLE
              </p>
            </div>
          </div>
          
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="lg:hidden w-full md:w-auto flex items-center justify-center space-x-4 border-2 border-foreground px-6 py-3 font-mono text-[10px] tracking-[0.4em] bg-foreground text-background hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500 font-extrabold shadow-brutalist"
          >
            <Filter size={16} />
            <span>FILTERS</span>
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/90 z-[100] backdrop-blur-xl lg:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 40, stiffness: 400 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-background z-[101] border-l-2 border-foreground/10 p-8 overflow-y-auto lg:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="font-display text-3xl tracking-tighter font-extrabold uppercase">FILTERS</h2>
                <button 
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-10 h-10 flex items-center justify-center border-2 border-foreground/10 hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-12">
                {/* Mobile Categories */}
                <div>
                  <h3 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 mb-6 uppercase font-extrabold">CATEGORY</h3>
                  <div className="flex flex-col space-y-4">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          updateFilter('category', cat);
                          setIsMobileFiltersOpen(false);
                        }}
                        className={cn(
                          "text-left font-display text-4xl tracking-tighter transition-colors duration-300 font-extrabold uppercase",
                          (activeCategory === cat || (!activeCategory && cat === 'ALL')) ? "text-accent" : "text-foreground/20"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Sizes */}
                <div>
                  <h3 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 mb-6 uppercase font-extrabold">SIZE</h3>
                  <div className="grid grid-cols-3 gap-px bg-foreground/10 border border-foreground/10 shadow-sm">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => updateFilter('size', activeSize === size ? null : size)}
                        className={cn(
                          "aspect-square flex items-center justify-center font-mono text-xs transition-all duration-300 font-extrabold",
                          activeSize === size ? "bg-accent text-accent-foreground" : "bg-background hover:bg-accent/5"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
