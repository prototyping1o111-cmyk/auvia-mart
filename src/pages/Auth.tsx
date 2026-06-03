import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Chrome } from 'lucide-react';
import { cn } from '../lib/utils';

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-background">
      <div className="w-full max-w-md border border-border p-8 md:p-12 relative overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent" />

        <div className="flex justify-center space-x-12 mb-16">
          <button 
            onClick={() => setIsLogin(true)}
            className={cn(
              "font-display text-4xl tracking-tighter transition-all duration-500 relative",
              isLogin ? "text-accent scale-110" : "text-foreground/20 hover:text-foreground/40"
            )}
          >
            LOGIN
            {isLogin && <motion.div layoutId="auth-underline" className="absolute -bottom-2 left-0 w-full h-1 bg-accent" />}
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={cn(
              "font-display text-4xl tracking-tighter transition-all duration-500 relative",
              !isLogin ? "text-accent scale-110" : "text-foreground/20 hover:text-foreground/40"
            )}
          >
            REGISTER
            {!isLogin && <motion.div layoutId="auth-underline" className="absolute -bottom-2 left-0 w-full h-1 bg-accent" />}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {isLogin ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20, skewX: '2deg' }}
              animate={{ opacity: 1, x: 0, skewX: '0deg' }}
              exit={{ opacity: 0, x: 20, skewX: '-2deg' }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="group">
                  <label className="font-mono text-[10px] tracking-[0.3em] text-foreground/40 mb-2 block uppercase">EMAIL ADDRESS</label>
                  <input type="email" placeholder="USER@AUVIA.COM" className="w-full bg-transparent border border-border p-5 font-mono text-sm focus:border-accent outline-none transition-colors" />
                </div>
                <div className="group">
                  <label className="font-mono text-[10px] tracking-[0.3em] text-foreground/40 mb-2 block uppercase">PASSWORD</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-border p-5 font-mono text-sm focus:border-accent outline-none transition-colors" />
                </div>
              </div>
              <div className="flex justify-end">
                <Link to="#" className="font-mono text-[10px] tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity underline underline-offset-4">FORGOT PASSWORD?</Link>
              </div>
              <button className="w-full bg-foreground text-background font-display text-3xl py-5 tracking-tighter hover:bg-accent hover:text-background transition-all duration-500 acid-invert">
                SIGN IN
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="register"
              initial={{ opacity: 0, x: 20, skewX: '-2deg' }}
              animate={{ opacity: 1, x: 0, skewX: '0deg' }}
              exit={{ opacity: 0, x: -20, skewX: '2deg' }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="group">
                  <label className="font-mono text-[10px] tracking-[0.3em] text-foreground/40 mb-2 block uppercase">FULL NAME</label>
                  <input type="text" placeholder="YOUR NAME" className="w-full bg-transparent border border-border p-5 font-mono text-sm focus:border-accent outline-none transition-colors" />
                </div>
                <div className="group">
                  <label className="font-mono text-[10px] tracking-[0.3em] text-foreground/40 mb-2 block uppercase">EMAIL ADDRESS</label>
                  <input type="email" placeholder="USER@AUVIA.COM" className="w-full bg-transparent border border-border p-5 font-mono text-sm focus:border-accent outline-none transition-colors" />
                </div>
                <div className="group">
                  <label className="font-mono text-[10px] tracking-[0.3em] text-foreground/40 mb-2 block uppercase">PASSWORD</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-transparent border border-border p-5 font-mono text-sm focus:border-accent outline-none transition-colors" />
                </div>
              </div>
              <button className="w-full bg-foreground text-background font-display text-3xl py-5 tracking-tighter hover:bg-accent hover:text-background transition-all duration-500 acid-invert">
                CREATE ACCOUNT
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 pt-12 border-t border-border">
          <button className="w-full border border-border p-5 flex items-center justify-center space-x-4 font-mono text-xs tracking-widest hover:border-accent hover:text-accent transition-all duration-500">
            <Chrome size={20} />
            <span>CONTINUE WITH GOOGLE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
