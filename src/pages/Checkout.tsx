import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, CheckCircle2, CreditCard, Truck, User, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Checkout = () => {
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Contact, 2: Shipping, 3: Payment
  const [paymentMethod, setPaymentMethod] = useState<'easypaisa' | 'bank' | null>(null);
  const [isOrdered, setIsOrdered] = useState(false);

  useEffect(() => {
    if (cart.length === 0 && !isOrdered) {
      navigate('/shop', { replace: true });
    }
  }, [cart.length, isOrdered, navigate]);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 10000 ? 0 : 300;
  const total = subtotal + shipping;

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      setIsOrdered(true);
      clearCart();
    }
  };

  if (isOrdered) {
    return (
      <div className="max-w-4xl mx-auto px-10 py-40 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="flex flex-col items-center relative p-20 md:p-32 border-8 border-foreground bg-background shadow-[40px_40px_0px_0px_rgba(0,0,0,0.1)]"
        >
          {/* Corner Accents */}
          <div className="absolute -top-6 -left-6 w-24 h-24 border-t-8 border-l-8 border-accent" />
          <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-8 border-r-8 border-accent" />

          <div className="w-40 h-40 bg-accent flex items-center justify-center mb-16 rotate-12 border-8 border-foreground shadow-[15px_15px_0px_0px_rgba(0,0,0,0.1)]">
            <CheckCircle2 size={80} className="text-background" />
          </div>
          <h1 className="text-8xl md:text-[12rem] font-display mb-12 tracking-tighter leading-[0.75] uppercase font-extrabold">ORDER<br/><span className="text-accent">CONFIRMED</span></h1>
          <p className="font-mono text-[11px] text-foreground/60 mb-20 tracking-[0.6em] uppercase max-w-md mx-auto leading-loose font-extrabold">
            YOUR ORDER #AM-92841 HAS BEEN RECEIVED AND IS BEING PROCESSED. WE WILL NOTIFY YOU ONCE SHIPPED.
          </p>
          <Link to="/shop" className="group relative w-full bg-foreground text-background font-display text-6xl py-12 tracking-tighter overflow-hidden uppercase font-extrabold border-4 border-foreground hover:border-accent shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)]">
            <span className="relative z-10">BACK TO CATALOG</span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-24">
        {/* Left: Forms */}
        <div className="space-y-24">
          {/* Progress Bar */}
          <div className="flex items-center space-x-8 mb-40">
            {[
              { id: 1, label: 'CONTACT', icon: User },
              { id: 2, label: 'SHIPPING', icon: Truck },
              { id: 3, label: 'PAYMENT', icon: CreditCard }
            ].map((s, i) => (
              <React.Fragment key={s.id}>
                <div className={cn(
                  "flex items-center space-x-6 font-mono text-[11px] tracking-[0.8em] transition-colors duration-500",
                  step >= s.id ? "text-accent" : "text-foreground/20"
                )}>
                  <div className={cn(
                    "w-14 h-14 flex items-center justify-center border-4 transition-all duration-700 font-extrabold shadow-[5px_5px_0px_0px_rgba(0,0,0,0.05)]",
                    step >= s.id ? "border-accent bg-accent text-background" : "border-foreground/10"
                  )}>
                    {step > s.id ? <CheckCircle2 size={24} /> : <span>{s.id}</span>}
                  </div>
                  <span className="hidden xl:inline font-extrabold">{s.label}</span>
                </div>
                {i < 2 && <div className={cn("flex-1 h-1.5 transition-colors duration-500", step > s.id ? "bg-accent" : "bg-foreground/10")} />}
              </React.Fragment>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-20"
              >
                <div className="flex items-center space-x-8 mb-10">
                  <h2 className="text-7xl md:text-9xl font-display tracking-tighter uppercase leading-none font-extrabold">CONTACT INFO</h2>
                  <div className="h-1.5 flex-1 bg-foreground/10" />
                </div>
                <div className="grid grid-cols-1 gap-12">
                  <div className="group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">EMAIL_ADDRESS</label>
                    <input type="email" placeholder="USER@AUVIA.COM" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                  <div className="flex items-center space-x-8">
                    <div className="relative w-10 h-10">
                      <input type="checkbox" id="news" className="peer absolute inset-0 opacity-0 cursor-pointer z-10" />
                      <div className="w-10 h-10 border-4 border-foreground bg-background peer-checked:bg-accent peer-checked:border-accent transition-all duration-500 flex items-center justify-center shadow-[5px_5px_0px_0px_rgba(0,0,0,0.05)]">
                        <CheckCircle2 size={20} className="text-background opacity-0 peer-checked:opacity-100 transition-opacity duration-500" />
                      </div>
                    </div>
                    <label htmlFor="news" className="font-mono text-[11px] tracking-[0.4em] text-foreground/60 uppercase font-extrabold cursor-pointer leading-relaxed">KEEP ME UPDATED ON NEW DROPS AND EXCLUSIVE CONTENT</label>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-20"
              >
                <div className="flex items-center space-x-8 mb-10">
                  <h2 className="text-7xl md:text-9xl font-display tracking-tighter uppercase leading-none font-extrabold">SHIPPING</h2>
                  <div className="h-1.5 flex-1 bg-foreground/10" />
                </div>
                <div className="grid grid-cols-2 gap-12">
                  <div className="group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">FIRST_NAME</label>
                    <input placeholder="FIRST" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                  <div className="group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">LAST_NAME</label>
                    <input placeholder="LAST" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                  <div className="col-span-2 group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">STREET_ADDRESS</label>
                    <input placeholder="HOUSE #, STREET, AREA" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                  <div className="group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">CITY</label>
                    <input placeholder="CITY" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                  <div className="group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">POSTAL_CODE</label>
                    <input placeholder="00000" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                  <div className="col-span-2 group">
                    <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">PHONE_NUMBER</label>
                    <input placeholder="+92 XXX XXXXXXX" className="w-full bg-transparent border-4 border-foreground p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-20"
              >
                <div className="flex items-center space-x-8 mb-10">
                  <h2 className="text-7xl md:text-9xl font-display tracking-tighter uppercase leading-none font-extrabold">PAYMENT</h2>
                  <div className="h-1.5 flex-1 bg-foreground/10" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground border-4 border-foreground shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)]">
                  <button 
                    onClick={() => setPaymentMethod('easypaisa')}
                    className={cn(
                      "p-16 text-left transition-all duration-700 relative overflow-hidden group",
                      paymentMethod === 'easypaisa' ? "bg-accent text-background" : "bg-background hover:bg-accent/10"
                    )}
                  >
                    <h3 className="font-display text-6xl mb-10 tracking-tighter uppercase font-extrabold">EASYPAISA</h3>
                    <p className={cn(
                      "font-mono text-[11px] leading-relaxed uppercase tracking-[0.4em] font-extrabold",
                      paymentMethod === 'easypaisa' ? "text-background/80" : "text-foreground/40"
                    )}>
                      TRANSFER TO 0300-1234567. UPLOAD SCREENSHOT BELOW.
                    </p>
                    <div className={cn(
                      "absolute top-0 right-0 w-20 h-20 border-b-4 border-l-4 transition-colors duration-700",
                      paymentMethod === 'easypaisa' ? "border-background/20" : "border-foreground/10"
                    )} />
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('bank')}
                    className={cn(
                      "p-16 text-left transition-all duration-700 relative overflow-hidden group",
                      paymentMethod === 'bank' ? "bg-accent text-background" : "bg-background hover:bg-accent/10"
                    )}
                  >
                    <h3 className="font-display text-6xl mb-10 tracking-tighter uppercase font-extrabold">BANK</h3>
                    <p className={cn(
                      "font-mono text-[11px] leading-relaxed uppercase tracking-[0.4em] font-extrabold",
                      paymentMethod === 'bank' ? "text-background/80" : "text-foreground/40"
                    )}>
                      IBAN: PK00BANK000012345678. UPLOAD SCREENSHOT BELOW.
                    </p>
                    <div className={cn(
                      "absolute top-0 right-0 w-20 h-20 border-b-4 border-l-4 transition-colors duration-700",
                      paymentMethod === 'bank' ? "border-background/20" : "border-foreground/10"
                    )} />
                  </button>
                </div>

                <AnimatePresence>
                  {paymentMethod && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="p-20 border-8 border-dashed border-accent/40 text-center overflow-hidden bg-accent/5"
                    >
                      <p className="font-mono text-[11px] tracking-[0.8em] mb-12 uppercase text-foreground/60 font-extrabold">UPLOAD_PAYMENT_PROOF (JPG/PNG)</p>
                      <input type="file" className="hidden" id="proof" />
                      <label htmlFor="proof" className="group relative inline-block bg-foreground text-background px-24 py-10 font-display text-4xl tracking-tighter cursor-pointer overflow-hidden uppercase font-extrabold border-4 border-foreground hover:border-accent shadow-[15px_15px_0px_0px_rgba(0,0,0,0.1)]">
                        <span className="relative z-10">SELECT FILE</span>
                        <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between items-center pt-24 border-t-8 border-foreground">
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="font-mono text-[11px] tracking-[0.8em] flex items-center hover:text-accent transition-all duration-500 font-extrabold group uppercase">
                <ArrowLeft size={20} className="mr-8 group-hover:-translate-x-6 transition-transform duration-500" /> BACK
              </button>
            ) : <div />}
            <button 
              onClick={handleNext}
              disabled={step === 3 && !paymentMethod}
              className="group relative bg-accent text-background font-display text-6xl px-40 py-10 tracking-tighter disabled:opacity-20 disabled:cursor-not-allowed overflow-hidden uppercase font-extrabold border-4 border-accent hover:border-foreground shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)]"
            >
              <span className="relative z-10 flex items-center">
                {step === 3 ? 'PLACE ORDER' : 'NEXT STEP'}
                <ArrowRight className="ml-8 group-hover:translate-x-6 transition-transform duration-500" size={36} />
              </span>
              <div className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
            </button>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="lg:sticky lg:top-32 h-fit border-8 border-foreground p-16 bg-foreground/5 relative shadow-[30px_30px_0px_0px_rgba(0,0,0,0.1)]">
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-8 border-l-8 border-accent" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-8 border-r-8 border-accent" />

          <h2 className="text-7xl font-display tracking-tighter mb-20 uppercase leading-none font-extrabold">SUMMARY</h2>
          <div className="space-y-16 mb-20 max-h-[50vh] overflow-y-auto no-scrollbar pr-8">
            {cart.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex space-x-10 group relative pb-12">
                <div className="w-32 h-44 bg-foreground/10 flex-shrink-0 border-4 border-foreground overflow-hidden relative shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div>
                    <h3 className="font-display text-4xl tracking-tighter leading-none mb-6 uppercase group-hover:text-accent transition-colors duration-500 font-extrabold">{item.name}</h3>
                    <div className="flex items-center space-x-6 font-mono text-[11px] text-foreground/40 uppercase tracking-[0.4em] font-extrabold">
                      <span>SIZE: {item.size}</span>
                      <div className="w-2 h-2 bg-foreground/20" />
                      <span>QTY: {item.quantity}</span>
                    </div>
                  </div>
                  <p className="font-mono text-3xl font-extrabold tracking-tighter">PKR {item.price * item.quantity}</p>
                </div>
                {/* Divider */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-foreground/5" />
              </div>
            ))}
          </div>

          <div className="space-y-10 pt-16 border-t-8 border-foreground">
            <div className="flex justify-between font-mono text-[11px] tracking-[0.6em] text-foreground/40 font-extrabold uppercase">
              <span>SUBTOTAL</span>
              <span>PKR {subtotal}</span>
            </div>
            <div className="flex justify-between font-mono text-[11px] tracking-[0.6em] text-foreground/40 font-extrabold uppercase">
              <span>SHIPPING</span>
              <span className={cn(shipping === 0 && "text-accent")}>{shipping === 0 ? 'FREE' : `PKR ${shipping}`}</span>
            </div>
            <div className="flex justify-between font-display text-6xl tracking-tighter pt-12 border-t-8 border-foreground mt-12 font-extrabold uppercase">
              <span>TOTAL</span>
              <span className="text-accent">PKR {total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
