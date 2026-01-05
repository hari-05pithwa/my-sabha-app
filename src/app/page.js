"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, PlusCircle, ArrowRight, LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/balaks');
        setStats({ total: res.data.data.length });
      } catch (err) { console.error("Stat fetch failed"); }
    };
    fetchStats();
  }, []);

  const menuItems = [
    { title: 'Attendance', desc: 'Mark or view presence', icon: <CheckCircle />, link: '/attendance', color: 'bg-emerald-500', light: 'bg-emerald-50' },
    { title: 'New Registration', desc: 'Add a new balak', icon: <PlusCircle />, link: '/register', color: 'bg-indigo-500', light: 'bg-indigo-50' },
    { title: 'Digital Directory', desc: 'Manage all profiles', icon: <Users />, link: '/data', color: 'bg-amber-500', light: 'bg-amber-50' },
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24">
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/70 border-b border-white/20 p-6 text-slate-900">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <div>
            <h1 className="text-2xl font-black tracking-tight">Jai Swaminarayan</h1>
            <p className="text-slate-500 text-sm font-medium">Sunday Sabha Portal</p>
          </div>
          <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
            <LayoutGrid size={24} />
          </div>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-indigo-600 p-6 rounded-[2.5rem] shadow-xl">
            <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider mb-1">Total Balaks</p>
            <h2 className="text-4xl font-black text-white">{stats.total}</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Status</p>
            <h2 className="text-xl font-black text-emerald-500 uppercase italic">Active</h2>
          </motion.div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] px-2">Main Menu</h3>
          {menuItems.map((item, idx) => (
            <motion.div key={idx} whileHover={{ x: 5 }} whileTap={{ scale: 0.98 }}>
              <Link href={item.link} className="flex items-center justify-between p-5 bg-white rounded-3xl shadow-sm border border-slate-100 group">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl ${item.light} flex items-center justify-center`}>
                    <div className={`${item.color} p-3 rounded-xl shadow-lg text-white`}>
                      {React.cloneElement(item.icon, { size: 22 })}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{item.title}</h4>
                    <p className="text-sm text-slate-400 font-medium">{item.desc}</p>
                  </div>
                </div>
                <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}