import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, User, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const Account = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses'>('orders');

  const orders = [
    { id: 'AM-92841', date: 'MAR 24, 2026', total: 12500, status: 'DELIVERED' },
    { id: 'AM-91022', date: 'FEB 12, 2026', total: 4500, status: 'CONFIRMED' },
    { id: 'AM-89231', date: 'JAN 05, 2026', total: 8200, status: 'SHIPPED' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <h1 className="text-6xl md:text-8xl font-display tracking-tighter mb-12 uppercase">MY ACCOUNT</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-16">
        {/* Sidebar Tabs */}
        <div className="flex flex-col space-y-2">
          {[
            { id: 'orders', label: 'ORDERS', icon: Package },
            { id: 'profile', label: 'PROFILE', icon: User },
            { id: 'addresses', label: 'ADDRESSES', icon: MapPin }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center space-x-4 p-4 font-display text-xl tracking-widest transition-all border",
                activeTab === tab.id ? "bg-accent text-background border-accent" : "border-transparent hover:border-border"
              )}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
          <button className="flex items-center space-x-4 p-4 font-display text-xl tracking-widest transition-all border border-transparent hover:border-border text-foreground/40 hover:text-foreground">
            <span>LOGOUT</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-border/5 border border-border p-8 md:p-12 min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <h2 className="text-4xl font-display mb-8 tracking-tight">ORDER HISTORY</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border font-mono text-[10px] tracking-widest text-foreground/40 uppercase">
                        <th className="pb-4">ORDER ID</th>
                        <th className="pb-4">DATE</th>
                        <th className="pb-4">TOTAL</th>
                        <th className="pb-4">STATUS</th>
                        <th className="pb-4 text-right">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono text-xs tracking-widest">
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-border/50 hover:bg-border/10 transition-colors">
                          <td className="py-6">{order.id}</td>
                          <td className="py-6">{order.date}</td>
                          <td className="py-6">PKR {order.total}</td>
                          <td className="py-6">
                            <span className={cn(
                              "px-2 py-1 text-[9px] font-bold",
                              order.status === 'DELIVERED' ? "bg-green-500/20 text-green-500" :
                              order.status === 'SHIPPED' ? "bg-blue-500/20 text-blue-500" :
                              "bg-accent/20 text-accent"
                            )}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-6 text-right">
                            <button className="underline underline-offset-4 hover:text-accent">VIEW</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <h2 className="text-4xl font-display mb-8 tracking-tight">PROFILE DETAILS</h2>
                <div className="max-w-md space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] tracking-widest text-foreground/40 uppercase">FULL NAME</label>
                      <input defaultValue="AHMED KHAN" className="w-full bg-transparent border border-border p-4 font-mono text-sm focus:border-accent outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] tracking-widest text-foreground/40 uppercase">EMAIL ADDRESS</label>
                      <input defaultValue="ahmed@example.com" className="w-full bg-transparent border border-border p-4 font-mono text-sm focus:border-accent outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] tracking-widest text-foreground/40 uppercase">PHONE NUMBER</label>
                      <input defaultValue="+92 300 1234567" className="w-full bg-transparent border border-border p-4 font-mono text-sm focus:border-accent outline-none" />
                    </div>
                  </div>
                  <button className="bg-foreground text-background font-display text-2xl px-12 py-4 tracking-widest hover:bg-accent hover:text-background transition-colors">
                    SAVE CHANGES
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'addresses' && (
              <motion.div key="addresses" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-4xl font-display tracking-tight">SAVED ADDRESSES</h2>
                  <button className="font-mono text-[10px] tracking-widest uppercase border border-foreground px-4 py-2 acid-invert">ADD NEW</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-border p-6 relative group">
                    <span className="absolute top-4 right-4 bg-accent text-background text-[9px] font-bold px-2 py-1">DEFAULT</span>
                    <h3 className="font-display text-xl mb-4">HOME</h3>
                    <p className="font-mono text-xs text-foreground/60 leading-relaxed uppercase tracking-widest">
                      123 DHA PHASE 5<br />LAHORE, PUNJAB<br />54000, PAKISTAN
                    </p>
                    <div className="mt-6 flex space-x-4">
                      <button className="font-mono text-[10px] tracking-widest uppercase underline underline-offset-4 hover:text-accent">EDIT</button>
                      <button className="font-mono text-[10px] tracking-widest uppercase underline underline-offset-4 hover:text-red-500">REMOVE</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
