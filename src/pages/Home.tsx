import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PRODUCTS, cn } from '../lib/utils';
import { ArrowRight, ArrowUpRight, Play, ShoppingBag, Instagram, Twitter, Facebook, ArrowDown } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const newArrivals = PRODUCTS.slice(4, 8);

  return (
    <div className="flex flex-col">
      {/* Hero Section - Brutalist Impact */}
      <section className="relative h-[85vh] flex flex-col justify-end border-b-2 border-foreground/10 overflow-hidden bg-background">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero" 
            className="w-full h-full object-cover grayscale brightness-[0.4] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
        </div>

        {/* Corner Accents for Hero */}
        <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-accent z-20" />
        <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-accent z-20" />

        {/* Hero Content */}
        <div className="relative z-10 px-6 md:px-12 pb-12 md:pb-24 max-w-[1800px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center space-x-4 mb-6"
              >
                <div className="h-px w-12 bg-accent" />
                <span className="font-mono text-[9px] tracking-[0.5em] text-accent uppercase font-extrabold">DROP_001 / ARCHITECTURE_OF_CHAOS</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl md:text-[9rem] font-display leading-[0.8] tracking-tighter uppercase mb-12 font-extrabold"
              >
                AUVIA<br />
                <span className="text-accent italic">MART.</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <Link 
                  to="/shop" 
                  className="group relative bg-foreground text-background px-8 py-4 font-display text-xl tracking-tighter overflow-hidden border-2 border-foreground hover:border-accent transition-colors duration-500 uppercase font-extrabold shadow-brutalist"
                >
                  <span className="relative z-10 flex items-center">
                    SHOP CATALOG <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform duration-500" size={24} />
                  </span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </Link>
                <button className="group glass px-8 py-4 font-display text-xl tracking-tighter hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500 flex items-center uppercase font-extrabold shadow-brutalist">
                  VIEW LOOKBOOK <Play className="ml-4 fill-current" size={18} />
                </button>
              </motion.div>
            </div>

            <div className="hidden lg:flex flex-col items-end justify-end space-y-12 pb-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="font-mono text-[9px] tracking-[0.8em] uppercase vertical-text border-l-2 border-accent pl-6 py-4 font-extrabold"
              >
                SCROLL_TO_EXPLORE
              </motion.div>
              <p className="max-w-xs font-mono text-[10px] tracking-widest text-foreground/50 uppercase leading-loose text-right border-r-2 border-foreground/10 pr-6 font-extrabold">
                DEFINED BY THE CHAOS OF THE STREETS AND THE RIGOR OF ARCHITECTURE. RAW, REFINED, RELENTLESS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="bg-foreground text-background py-4 border-b-2 border-foreground overflow-hidden whitespace-nowrap relative">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block font-display text-2xl tracking-[0.2em] uppercase font-extrabold"
        >
          NEW DROPS EVERY FRIDAY · FREE DELIVERY OVER 10K · EASYPAISA ACCEPTED · RETURNS IN 7 DAYS · NEW DROPS EVERY FRIDAY · FREE DELIVERY OVER 10K · EASYPAISA ACCEPTED · RETURNS IN 7 DAYS · 
        </motion.div>
      </div>

      {/* Featured Collection */}
      <section className="py-24 px-6 md:px-12 max-w-[1800px] mx-auto w-full relative">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="font-mono text-[10px] tracking-[0.6em] text-accent uppercase mb-4 block font-extrabold">FEATURED_SELECTION</span>
            <h2 className="text-5xl md:text-7xl font-display tracking-tighter leading-[0.8] uppercase font-extrabold">THE CORE<br/>COLLECTION</h2>
          </div>
          <Link 
            to="/shop" 
            className="group font-mono text-[10px] tracking-[0.6em] uppercase flex items-center border-b-2 border-accent pb-2 hover:text-accent transition-all duration-500 font-extrabold"
          >
            EXPLORE FULL CATALOG <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product: any, idx: number) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Section - Split Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-y-2 border-foreground/10">
        <div className="relative aspect-square lg:aspect-auto overflow-hidden lg:border-r-2 lg:border-foreground/10 group">
          <img 
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000" 
            alt="Editorial 1" 
            className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="absolute bottom-12 left-12">
            <h3 className="text-6xl md:text-8xl font-display tracking-tighter text-white uppercase mb-8 leading-none font-extrabold drop-shadow-lg">STREET<br/>ARCHIVE</h3>
            <button className="bg-white text-black px-8 py-4 font-mono text-[11px] tracking-[0.4em] uppercase hover:bg-accent hover:text-white transition-all duration-500 font-extrabold shadow-brutalist">READ_STORY</button>
          </div>
        </div>
        <div className="p-12 md:p-24 flex flex-col justify-center bg-surface relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-accent/20" />
          
          <span className="font-mono text-[11px] tracking-[0.6em] text-accent uppercase mb-12 block font-extrabold">ABOUT_THE_BRAND</span>
          <h2 className="text-5xl md:text-7xl font-display tracking-tighter leading-[0.8] uppercase mb-12 font-extrabold">
            WE ARE THE<br/>
            <span className="text-accent underline underline-offset-[16px] decoration-4">NEW STANDARD</span><br/>
            OF PAKISTANI<br/>
            STREETWEAR.
          </h2>
          <p className="font-sans text-xl text-foreground/60 leading-relaxed max-w-xl mb-12 font-medium">
            Auvia Mart was born from the intersection of raw urban energy and structural precision. We don't just make clothes; we build armor for the modern nomad.
          </p>
          <div className="grid grid-cols-2 gap-12 border-t border-foreground/5 pt-12">
            <div>
              <h4 className="font-display text-5xl tracking-tighter mb-4 font-extrabold">300GSM</h4>
              <p className="font-mono text-[10px] tracking-[0.4em] text-foreground/30 uppercase font-extrabold">HEAVYWEIGHT_FABRIC</p>
            </div>
            <div>
              <h4 className="font-display text-5xl tracking-tighter mb-4 font-extrabold">100%</h4>
              <p className="font-mono text-[10px] tracking-[0.4em] text-foreground/30 uppercase font-extrabold">PREMIUM_COTTON</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Grid - Asymmetric */}
      <section className="py-24 px-6 md:px-12 max-w-[1800px] mx-auto w-full">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-6xl md:text-8xl font-display tracking-tighter leading-[0.8] uppercase font-extrabold">NEW<br/>ARRIVALS</h2>
          <div className="hidden md:block font-mono text-[11px] tracking-[0.6em] text-foreground/30 uppercase text-right font-extrabold">
            LATEST_DROPS<br/>SPRING / SUMMER 26
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7">
            <ProductCard {...newArrivals[0]} />
          </div>
          <div className="md:col-span-5 flex flex-col justify-center space-y-8">
            <div className="aspect-square bg-surface border border-foreground/5 flex items-center justify-center p-12 relative group overflow-hidden shadow-sm hover:shadow-brutalist transition-all duration-500">
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-accent/20" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-accent/20" />
              
              <div className="text-center relative z-10">
                <ShoppingBag size={48} className="mx-auto mb-8 text-accent group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-4xl font-display tracking-tighter uppercase mb-6 font-extrabold">CURATED FOR YOU</h3>
                <p className="font-mono text-[11px] tracking-[0.4em] text-foreground/40 uppercase mb-8 leading-loose font-extrabold">DISCOVER PIECES THAT DEFINE YOUR STYLE.</p>
                <Link to="/shop" className="inline-block bg-foreground text-background px-8 py-4 font-display text-2xl tracking-tighter hover:bg-accent hover:text-accent-foreground transition-all duration-500 uppercase font-extrabold shadow-brutalist">SHOP ALL</Link>
              </div>
              
              {/* Background decorative text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[15rem] text-foreground/[0.02] pointer-events-none select-none uppercase">AUVIA</div>
            </div>
          </div>
          <div className="md:col-span-4">
            <ProductCard {...newArrivals[1]} />
          </div>
          <div className="md:col-span-4">
            <ProductCard {...newArrivals[2]} />
          </div>
          <div className="md:col-span-4">
            <ProductCard {...newArrivals[3]} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-accent text-accent-foreground overflow-hidden border-y-2 border-foreground/10">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full grid grid-cols-12 gap-px bg-background/20">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-full border-r border-background/20" />
            ))}
          </div>
        </div>
        
        <div className="relative z-10 px-6 text-center">
          <motion.h2 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-[10rem] font-display tracking-tighter leading-[0.8] uppercase mb-12 font-extrabold"
          >
            JOIN THE<br/>MOVEMENT
          </motion.h2>
          <p className="font-mono text-xl tracking-[0.3em] uppercase mb-16 max-w-2xl mx-auto font-extrabold">
            SUBSCRIBE TO GET EARLY ACCESS TO NEW DROPS AND EXCLUSIVE CONTENT.
          </p>
          <form className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="ENTER_YOUR_EMAIL" 
              className="flex-1 bg-background/20 border-2 border-accent-foreground/20 px-6 py-4 font-mono text-sm tracking-[0.3em] uppercase placeholder:text-accent-foreground/40 focus:outline-none focus:bg-background/40 transition-all duration-500 font-extrabold"
            />
            <button className="bg-accent-foreground text-accent px-12 py-4 font-display text-3xl tracking-tighter hover:bg-foreground hover:text-background transition-all duration-500 uppercase font-extrabold shadow-brutalist">
              SIGN UP
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-foreground/10 py-24 bg-background relative overflow-hidden">
        {/* Decorative background text */}
        <div className="absolute -bottom-24 -left-24 font-display text-[25rem] text-foreground/[0.02] pointer-events-none select-none uppercase leading-none">AUVIA</div>
        
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-6xl md:text-8xl font-display leading-none mb-12 font-extrabold">AUVIA<span className="text-accent">.</span></h2>
            <div className="flex flex-wrap gap-12">
              <div className="space-y-4">
                <h4 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 uppercase font-extrabold">LOCATION</h4>
                <p className="font-mono text-[11px] tracking-widest uppercase leading-loose font-extrabold">KARACHI, PK<br/>LAHORE, PK</p>
              </div>
              <div className="space-y-4">
                <h4 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 uppercase font-extrabold">CONTACT</h4>
                <p className="font-mono text-[11px] tracking-widest uppercase leading-loose font-extrabold">HELLO@AUVIA.MART<br/>+92 300 1234567</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <h4 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 uppercase font-extrabold">NAVIGATION</h4>
            <ul className="space-y-4 font-display text-3xl tracking-tighter font-extrabold">
              <li><Link to="/shop" className="hover:text-accent transition-colors duration-500 block uppercase">SHOP ALL</Link></li>
              <li><Link to="/#collections" className="hover:text-accent transition-colors duration-500 block uppercase">COLLECTIONS</Link></li>
              <li><Link to="/account" className="hover:text-accent transition-colors duration-500 block uppercase">MY ACCOUNT</Link></li>
              <li><Link to="/admin" className="hover:text-accent transition-colors duration-500 block uppercase">ADMIN</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-mono text-[9px] tracking-[0.6em] text-foreground/40 uppercase font-extrabold">SOCIAL</h4>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Instagram, label: 'INSTAGRAM' },
                { icon: Twitter, label: 'TWITTER' },
                { icon: Facebook, label: 'FACEBOOK' }
              ].map((social, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-12 h-12 flex items-center justify-center border-2 border-foreground/10 hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-500 group shadow-brutalist"
                >
                  <social.icon size={20} className="group-hover:scale-110 transition-transform duration-500" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 mt-24 pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="flex items-center gap-8">
            <span className="font-mono text-[9px] tracking-widest text-foreground/30 uppercase font-extrabold">© 2026 AUVIA-MART.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 font-mono text-[9px] tracking-widest text-foreground/30 uppercase font-extrabold">
            <a href="#" className="hover:text-foreground transition-colors duration-500">PRIVACY_POLICY</a>
            <a href="#" className="hover:text-foreground transition-colors duration-500">TERMS_OF_SERVICE</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
