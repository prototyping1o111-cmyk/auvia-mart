import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, ShoppingCart, Users, Package, TrendingUp, MoreVertical, Edit2, Trash2, KeyRound } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn, PRODUCTS } from '../lib/utils';

const data = [
  { name: 'MON', sales: 4000 },
  { name: 'TUE', sales: 3000 },
  { name: 'WED', sales: 2000 },
  { name: 'THU', sales: 2780 },
  { name: 'FRI', sales: 1890 },
  { name: 'SAT', sales: 2390 },
  { name: 'SUN', sales: 3490 },
];

export const Admin = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const stats = [
    { label: 'REVENUE', value: 'PKR 1.2M', icon: TrendingUp, delta: '+12%' },
    { label: 'ORDERS', value: '142', icon: ShoppingCart, delta: '+5%' },
    { label: 'CUSTOMERS', value: '892', icon: Users, delta: '+18%' },
    { label: 'STOCK', value: '45', icon: Package, delta: '-2%' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'auvia2026') {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-24 bg-background text-foreground">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="relative max-w-2xl w-full p-20 md:p-32 border-8 border-foreground bg-background shadow-[40px_40px_0px_0px_rgba(0,0,0,0.1)] text-center"
        >
          {/* Corner Accents */}
          <div className="absolute -top-6 -left-6 w-24 h-24 border-t-8 border-l-8 border-accent" />
          <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-8 border-r-8 border-accent" />

          <div className="w-40 h-40 bg-accent flex items-center justify-center mb-16 mx-auto rotate-12 border-8 border-foreground shadow-[15px_15px_0px_0px_rgba(0,0,0,0.1)]">
            <Lock size={80} className="text-background" />
          </div>

          <h1 className="text-8xl md:text-[10rem] font-display mb-8 tracking-tighter leading-[0.75] uppercase font-extrabold">
            ADMIN<br /><span className="text-accent">ACCESS</span>
          </h1>

          <p className="font-mono text-[11px] text-foreground/60 mb-20 tracking-[0.6em] uppercase max-w-md mx-auto leading-loose font-extrabold">
            RESTRICTED_ZONE
          </p>

          <div className="space-y-12">
            <div className="group text-left">
              <label className="font-mono text-[11px] tracking-[0.6em] text-foreground/40 mb-6 block uppercase font-extrabold">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(false); }}
                onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
                placeholder="ENTER_ACCESS_CODE"
                className={cn(
                  "w-full bg-transparent border-4 p-10 font-mono text-xl focus:border-accent outline-none transition-all duration-500 placeholder:text-foreground/10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]",
                  error ? "border-red-500" : "border-foreground"
                )}
              />
              {error && (
                <p className="font-mono text-[11px] tracking-[0.6em] text-red-500 mt-6 uppercase font-extrabold">
                  ACCESS_DENIED — INVALID_CREDENTIALS
                </p>
              )}
            </div>

            <button
              onClick={handleAuth}
              className="group relative w-full bg-accent text-background font-display text-6xl py-12 tracking-tighter overflow-hidden uppercase font-extrabold border-4 border-accent hover:border-foreground shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)]"
            >
              <span className="relative z-10">AUTHENTICATE</span>
              <div className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[280px_1fr]">
      {/* Admin Sidebar */}
      <aside className="border-r border-border bg-border/5 p-8 flex flex-col">
        <div className="mb-12">
          <h2 className="font-display text-3xl tracking-tighter">ADMIN PORTAL</h2>
          <p className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase mt-1">AUVIA-MART CORE</p>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
            { id: 'products', label: 'PRODUCTS', icon: Package },
            { id: 'orders', label: 'ORDERS', icon: ShoppingCart },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={cn(
                "w-full flex items-center space-x-4 p-4 font-display text-xl tracking-widest transition-all border",
                activeView === item.id ? "bg-accent text-background border-accent" : "border-transparent hover:border-border"
              )}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-border">
          <button className="w-full text-left font-mono text-[10px] tracking-widest uppercase text-foreground/40 hover:text-foreground">
            EXIT ADMIN
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="p-8 md:p-12">
        <AnimatePresence mode="wait">
          {activeView === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="border border-border p-6 bg-border/5">
                    <div className="flex justify-between items-start mb-4">
                      <stat.icon size={20} className="text-accent" />
                      <span className="font-mono text-[10px] text-green-500">{stat.delta}</span>
                    </div>
                    <h3 className="font-mono text-xs tracking-widest text-foreground/40 uppercase mb-1">{stat.label}</h3>
                    <p className="font-display text-3xl tracking-tight">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="border border-border p-8 bg-border/5">
                <h3 className="font-display text-2xl mb-8 tracking-widest uppercase">SALES OVERVIEW</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        stroke="#666" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        fontFamily="Space Mono"
                      />
                      <YAxis 
                        stroke="#666" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        fontFamily="Space Mono"
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333', fontFamily: 'Space Mono', fontSize: '10px' }}
                        itemStyle={{ color: '#c8ff00' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="sales" 
                        stroke="#c8ff00" 
                        strokeWidth={2} 
                        dot={{ r: 4, fill: '#c8ff00' }} 
                        activeDot={{ r: 6 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'products' && (
            <motion.div key="products" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex justify-between items-end mb-12">
                <h2 className="text-5xl font-display tracking-tight">PRODUCT INVENTORY</h2>
                <button className="bg-accent text-background font-display text-xl px-8 py-3 hover:bg-foreground hover:text-background transition-colors">
                  ADD PRODUCT
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border font-mono text-[10px] tracking-widest text-foreground/40 uppercase">
                      <th className="pb-4">IMAGE</th>
                      <th className="pb-4">NAME</th>
                      <th className="pb-4">CATEGORY</th>
                      <th className="pb-4">PRICE</th>
                      <th className="pb-4">STOCK</th>
                      <th className="pb-4 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-xs tracking-widest">
                    {PRODUCTS.map((p) => (
                      <tr key={p.id} className="border-b border-border/50 hover:bg-border/10 transition-colors">
                        <td className="py-4">
                          <div className="w-12 h-16 bg-border/20">
                            <img src={p.image} alt="" className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="py-4">{p.name}</td>
                        <td className="py-4">{p.category}</td>
                        <td className="py-4">PKR {p.price}</td>
                        <td className="py-4">24</td>
                        <td className="py-4 text-right">
                          <div className="flex justify-end space-x-4">
                            <button className="hover:text-accent"><Edit2 size={16} /></button>
                            <button className="hover:text-red-500"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeView === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-5xl font-display tracking-tight mb-12">ORDER MANAGEMENT</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border font-mono text-[10px] tracking-widest text-foreground/40 uppercase">
                      <th className="pb-4">ORDER ID</th>
                      <th className="pb-4">CUSTOMER</th>
                      <th className="pb-4">DATE</th>
                      <th className="pb-4">AMOUNT</th>
                      <th className="pb-4">STATUS</th>
                      <th className="pb-4 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-xs tracking-widest">
                    {[
                      { id: 'AM-92841', customer: 'AHMED KHAN', date: 'MAR 24, 2026', amount: 12500, status: 'PENDING' },
                      { id: 'AM-92840', customer: 'SARA ALI', date: 'MAR 23, 2026', amount: 4500, status: 'CONFIRMED' },
                      { id: 'AM-92839', customer: 'ZAIN MALIK', date: 'MAR 23, 2026', amount: 8200, status: 'SHIPPED' },
                    ].map((order) => (
                      <tr key={order.id} className="border-b border-border/50 hover:bg-border/10 transition-colors">
                        <td className="py-6">{order.id}</td>
                        <td className="py-6">{order.customer}</td>
                        <td className="py-6">{order.date}</td>
                        <td className="py-6">PKR {order.amount}</td>
                        <td className="py-6">
                          <select className="bg-transparent border border-border p-1 text-[10px] focus:outline-none focus:border-accent">
                            <option value="PENDING">PENDING</option>
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="SHIPPED">SHIPPED</option>
                            <option value="DELIVERED">DELIVERED</option>
                          </select>
                        </td>
                        <td className="py-6 text-right">
                          <button className="hover:text-accent"><MoreVertical size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
