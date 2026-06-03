import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../lib/utils';
import { useStore } from '../store';
import { motion } from 'motion/react';
import { ChevronRight, Plus, Minus, ArrowLeft, ShoppingBag, Ruler, Truck, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('details');

  const product = useMemo(() => PRODUCTS.find(p => p.id === id), [id]);

  if (!product) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-20 text-center">
      <h1 className="font-display text-9xl tracking-tighter uppercase mb-12 font-extrabold">PRODUCT_NOT_FOUND</h1>
      <Link to="/shop" className="bg-foreground text-background px-16 py-8 font-display text-5xl tracking-tighter hover:bg-accent transition-all border-8 border-foreground uppercase font-extrabold">BACK_TO_CATALOG</Link>
    </div>
  );

  const relatedProducts = PRODUCTS.filter(p => p.id !== id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('PLEASE SELECT A SIZE');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart({ ...product, size: selectedSize });
    }
  };

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-20 py-24">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-6 font-mono text-[11px] tracking-[0.6em] uppercase text-foreground/40 mb-24 font-extrabold">
        <Link to="/" className="hover:text-accent transition-colors">HOME</Link>
        <div className="w-2 h-2 bg-accent" />
        <Link to="/shop" className="hover:text-accent transition-colors">CATALOG</Link>
        <div className="w-2 h-2 bg-accent" />
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-16 mb-32">
        {/* Image Gallery */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[3/4] bg-border/5 overflow-hidden border-4 border-foreground group relative shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)]"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-8 border-l-8 border-accent z-10" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-8 border-r-8 border-accent z-10" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-8 border-l-8 border-accent z-10" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-8 border-r-8 border-accent z-10" />
            
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
          </motion.div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="aspect-[3/4] bg-border/5 border-4 border-foreground/10 overflow-hidden group cursor-pointer relative hover:border-accent transition-all duration-500 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]"
              >
                <img 
                  src={`https://picsum.photos/seed/${product.id}-${i}/800/1000`} 
                  alt="" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="border-b-4 border-foreground pb-8 mb-8 relative">
            <div className="flex items-center space-x-4 mb-6">
              <span className="font-mono text-[11px] tracking-[0.8em] text-accent font-extrabold uppercase">{product.category}</span>
              <div className="h-1 flex-1 bg-foreground/10" />
            </div>
            <h1 className="text-5xl md:text-7xl font-display tracking-tighter leading-[0.75] mb-6 uppercase font-extrabold">{product.name}</h1>
            <p className="font-mono text-3xl tracking-tighter font-extrabold text-accent">PKR {product.price}</p>
            
            {/* Decorative element */}
            <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-accent" />
          </div>

          <p className="font-sans text-lg text-foreground/70 mb-12 leading-relaxed max-w-2xl font-extrabold">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <span className="font-mono text-[11px] tracking-[0.6em] uppercase text-foreground/40 font-extrabold">SELECT_SIZE</span>
              <button className="font-mono text-[10px] tracking-[0.6em] uppercase underline underline-offset-4 opacity-40 hover:opacity-100 hover:text-accent transition-all font-extrabold flex items-center">
                <Ruler size={14} className="mr-2" /> SIZE_GUIDE
              </button>
            </div>
            <div className="grid grid-cols-4 gap-px bg-foreground border-4 border-foreground shadow-[15px_15px_0px_0px_rgba(0,0,0,0.1)]">
              {['S', 'M', 'L', 'XL'].map((size) => {
                const isAvailable = product.sizes.includes(size);
                return (
                  <button
                    key={size}
                    disabled={!isAvailable}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "relative aspect-square flex items-center justify-center font-mono text-sm transition-all duration-500 font-extrabold",
                      !isAvailable && "opacity-20 cursor-not-allowed overflow-hidden bg-foreground/5",
                      selectedSize === size ? "bg-accent text-background" : "bg-background hover:bg-accent/10"
                    )}
                  >
                    {size}
                    {!isAvailable && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[140%] h-[1px] bg-foreground rotate-45 opacity-50" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-col space-y-6 mb-12">
            <div className="flex items-center border-4 border-foreground w-fit h-12 bg-background shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-full flex items-center justify-center hover:bg-accent hover:text-background transition-all duration-500"
              >
                <Minus size={20} />
              </button>
              <span className="w-12 text-center font-mono text-xl font-extrabold border-x-4 border-foreground h-full flex items-center justify-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-full flex items-center justify-center hover:bg-accent hover:text-background transition-all duration-500"
              >
                <Plus size={20} />
              </button>
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full bg-foreground text-background font-display text-3xl py-5 tracking-tighter hover:bg-accent hover:text-background transition-all duration-700 relative group overflow-hidden border-4 border-foreground hover:border-accent uppercase font-extrabold shadow-[15px_15px_0px_0px_rgba(0,0,0,0.1)]"
            >
              <span className="relative z-10 flex items-center justify-center">
                ADD_TO_BAG <ShoppingBag className="ml-4" size={24} />
              </span>
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
            </motion.button>
          </div>

          {/* Accordions */}
          <div className="border-t-4 border-foreground">
            {[
              { id: 'details', title: 'DETAILS', icon: Ruler, content: '100% Premium Cotton. 300GSM Heavyweight Fabric. Pre-shrunk. Made in Pakistan.' },
              { id: 'shipping', title: 'SHIPPING', icon: Truck, content: 'Free shipping on orders over PKR 10,000. Delivery within 3-5 business days. 7-day easy returns.' },
              { id: 'care', title: 'CARE', icon: ShieldCheck, content: 'Machine wash cold. Tumble dry low. Do not iron on print.' }
            ].map((item) => (
              <div key={item.id} className="border-b-4 border-foreground">
                <button 
                  onClick={() => setActiveAccordion(activeAccordion === item.id ? null : item.id)}
                  className="w-full py-6 flex justify-between items-center group"
                >
                  <span className="font-display text-3xl tracking-tighter group-hover:text-accent transition-all duration-500 uppercase font-extrabold flex items-center">
                    <item.icon size={24} className="mr-4 text-foreground/20 group-hover:text-accent transition-colors" />
                    {item.title}
                  </span>
                  <div className={cn(
                    "w-10 h-10 flex items-center justify-center border-4 border-foreground group-hover:border-accent transition-all duration-500",
                    activeAccordion === item.id && "bg-accent border-accent text-background rotate-45"
                  )}>
                    <Plus size={20} />
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: activeAccordion === item.id ? 'auto' : 0, opacity: activeAccordion === item.id ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-8 font-mono text-sm tracking-widest text-foreground/60 leading-relaxed uppercase max-w-2xl font-extrabold">
                    {item.content}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="border-t-4 border-foreground pt-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <h2 className="text-5xl md:text-7xl font-display tracking-tighter leading-[0.75] uppercase font-extrabold">YOU MIGHT<br/>ALSO LIKE</h2>
          <Link to="/shop" className="font-mono text-[11px] tracking-[0.8em] uppercase border-b-4 border-accent pb-2 hover:text-accent transition-all duration-500 font-extrabold mb-2">VIEW_ALL_CATALOG</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          {relatedProducts.map((p: any, idx: number) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
            >
              <ProductCard {...p} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
