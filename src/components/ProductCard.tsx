import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { Plus, ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  key?: string | number;
}

export const ProductCard = ({ id, name, price, image, category }: ProductCardProps) => {
  const { setActiveProduct } = useStore();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => setActiveProduct(id)}
      className="group relative flex flex-col h-full bg-surface cursor-pointer overflow-hidden border border-foreground/10 hover:border-accent transition-all duration-500 shadow-sm hover:shadow-brutalist-accent hover-lift"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-foreground/5">
        {/* Category Tag */}
        <div className="absolute top-4 left-4 z-20">
          <span className="glass px-3 py-1 font-mono text-[8px] tracking-[0.3em] uppercase text-foreground/60 group-hover:text-accent group-hover:border-accent transition-all duration-500 font-extrabold">
            {category}
          </span>
        </div>

        {/* Image with Zoom Effect */}
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        
        {/* Quick View Indicator */}
        <div className="absolute bottom-4 left-4 right-4 z-20 translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]">
          <div className="bg-foreground text-background py-3 px-6 font-display text-lg tracking-tighter flex justify-between items-center uppercase font-extrabold">
            <span>QUICK VIEW</span>
            <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-500" />
          </div>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1 border-t border-foreground/10 group-hover:border-accent transition-colors duration-500">
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3 className="font-display text-xl tracking-tighter leading-none uppercase group-hover:text-accent transition-colors duration-500 font-extrabold">
            {name}
          </h3>
          <p className="font-mono text-base tracking-tighter font-extrabold">
            PKR {price}
          </p>
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-foreground/5">
          <span className="font-mono text-[8px] tracking-[0.4em] uppercase text-foreground/20 group-hover:text-foreground/40 transition-colors duration-500 font-extrabold">
            S/S 26_DROP
          </span>
          <div className="flex space-x-2">
            {['S', 'M', 'L'].map(s => (
              <span key={s} className="font-mono text-[8px] text-foreground/20 font-extrabold group-hover:text-foreground/40 transition-colors">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Corner Accents - More subtle */}
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent opacity-0 group-hover:opacity-100 transition-all duration-500" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent opacity-0 group-hover:opacity-100 transition-all duration-500" />
    </motion.div>
  );
};
