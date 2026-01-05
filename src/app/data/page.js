"use client";
import React, { useState } from 'react';
import useSWR from 'swr';
import { Search, Phone, User, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const fetcher = url => axios.get(url).then(res => res.data.data);

export default function Directory() {
  const [search, setSearch] = useState("");
  
  const { data: balaks, error, isLoading } = useSWR('/api/balaks', fetcher, {
    refreshInterval: 1000, 
  });

  const filtered = balaks?.filter(b => 
    b.fullName.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="p-6 max-w-md mx-auto bg-[#F8FAFC] min-h-screen pb-24">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
          <ArrowLeft size={20}/>
        </Link>
        <h1 className="text-2xl font-black text-slate-900">Directory</h1>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
        <input 
          type="text" 
          placeholder="Search by name..." 
          className="w-full pl-14 pr-6 py-5 rounded-[2rem] bg-white border-none shadow-xl shadow-indigo-50/50 focus:ring-4 focus:ring-indigo-100 outline-none font-bold text-slate-700 transition-all"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center mt-20 gap-4">
          <Loader2 className="animate-spin text-indigo-500" size={40} />
          <p className="font-black text-slate-300 uppercase tracking-widest text-xs">Loading...</p>
        </div>
      ) : (
        <div className="grid gap-4">
          <AnimatePresence>
            {filtered.map((balak) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={balak._id} 
                className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-50 flex items-center gap-5"
              >
                <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden border-2 border-slate-50 shadow-inner shrink-0 bg-slate-100">
                  {balak.photoUrl ? (
                    <img src={balak.photoUrl} className="w-full h-full object-cover" alt="" />
                  ) : (
                    <User className="w-full h-full p-4 text-slate-300" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  {/* Full Name display */}
                  <h3 className="font-black text-slate-800 text-lg leading-tight break-words">
                    {balak.fullName}
                  </h3>
                  <p className="text-xs font-black text-indigo-500 uppercase tracking-wider mt-1">
                    {balak.standard}
                  </p>
                  
                  {/* Phone Number Display and Trigger */}
                  <a 
                    href={`tel:${balak.phoneNumber}`} 
                    className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl font-black text-xs tracking-tight active:scale-95 transition-transform border border-emerald-100/50"
                  >
                    <Phone size={14} className="shrink-0"/> 
                    {balak.phoneNumber.includes('N/A') ? 'No Number' : balak.phoneNumber}
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filtered.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <p className="text-slate-400 font-bold">No results found for "{search}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}