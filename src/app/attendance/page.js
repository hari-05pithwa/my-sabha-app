"use client";
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Save, Loader2, ArrowLeft, Lock, CheckCircle2, Eye, Edit3 } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { getSundaysInMonth } from '@/utils/dateHelpers';

export default function AttendancePage() {
  const [mode, setMode] = useState("mark"); // "mark" or "view"
  const [loading, setLoading] = useState(false);
  const [balaks, setBalaks] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [attendanceData, setAttendanceData] = useState({});
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    axios.get('/api/balaks').then(res => setBalaks(res.data.data));
  }, []);

  useEffect(() => {
    if (selectedDate) {
      setLoading(true);
      axios.get(`/api/attendance?date=${selectedDate}`).then(res => {
        if (res.data.data) {
          const formatted = {};
          res.data.data.records.forEach(r => formatted[r.balakId._id] = r.status);
          setAttendanceData(formatted);
        } else {
          setAttendanceData({});
        }
        setHasChanges(false);
        setLoading(false);
      });
    }
  }, [selectedDate]);

  const sundays = selectedMonth ? getSundaysInMonth(selectedMonth) : [];

  const handleSave = async () => {
    const toastId = toast.loading("Saving attendance...");
    setLoading(true);
    const records = balaks.map(b => ({
      balakId: b._id,
      status: attendanceData[b._id] || 'absent'
    }));

    try {
      await axios.post('/api/attendance', {
        date: selectedDate,
        month: selectedMonth,
        records
      });
      toast.success("Saved Successfully!", { 
        id: toastId,
        icon: <CheckCircle2 className="text-emerald-500" />
      });
      setHasChanges(false);
    } catch (err) {
      toast.error("Sync failed", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-[#F8FAFC] min-h-screen pb-32">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/" className="p-2 bg-white rounded-full shadow-sm text-slate-900"><ArrowLeft size={20}/></Link>
        <h1 className="text-xl font-bold text-slate-900">Attendance Center</h1>
      </div>

      {/* Mode Switcher */}
      <div className="flex bg-slate-200/50 p-1.5 rounded-2xl mb-8">
        <button 
          onClick={() => setMode("mark")}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all ${mode === 'mark' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
        >
          <Edit3 size={16}/> Mark
        </button>
        <button 
          onClick={() => setMode("view")}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all ${mode === 'view' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
        >
          <Eye size={16}/> View
        </button>
      </div>

      {/* Date Selectors */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <select className="p-4 rounded-2xl bg-white shadow-sm font-bold text-sm text-slate-900" value={selectedMonth} onChange={(e) => { setSelectedMonth(e.target.value); setSelectedDate(""); }}>
          <option value="">Month</option>
          {["January-2026", "February-2026", "March-2026"].map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select disabled={!selectedMonth} className="p-4 rounded-2xl bg-white shadow-sm font-bold text-sm disabled:opacity-50 text-slate-900" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}>
          <option value="">Date</option>
          {sundays.map(s => <option key={s.toISOString()} value={s.toISOString()}>{s.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</option>)}
        </select>
      </div>

      <div className="space-y-3 relative">
        {!selectedDate && (
          <div className="absolute inset-0 z-10 bg-slate-50/60 backdrop-blur-[1px] flex items-center justify-center">
            <div className="bg-white px-6 py-3 rounded-full shadow-xl border flex items-center gap-2 font-bold text-slate-400">
              <Lock size={16} /> Select Date First
            </div>
          </div>
        )}

        {balaks.map((balak) => (
          <div key={balak._id} className="bg-white p-4 rounded-3xl shadow-sm flex items-center justify-between text-slate-900">
            <div className="flex items-center gap-3">
              <img src={balak.photoUrl} className="w-10 h-10 rounded-full object-cover" />
              <span className="font-bold">{balak.fullName.split(' ')[0]}</span>
            </div>
            
            <div className={`flex p-1 rounded-xl ${mode === 'view' ? 'pointer-events-none' : 'bg-slate-100'}`}>
               {mode === 'mark' ? (
                 <>
                  <button onClick={() => { setAttendanceData(p => ({...p, [balak._id]: 'present'})); setHasChanges(true); }} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${attendanceData[balak._id] === 'present' ? 'bg-emerald-500 text-white shadow-md' : 'text-slate-400'}`}>P</button>
                  <button onClick={() => { setAttendanceData(p => ({...p, [balak._id]: 'absent'})); setHasChanges(true); }} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${attendanceData[balak._id] === 'absent' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400'}`}>A</button>
                 </>
               ) : (
                 <span className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase ${attendanceData[balak._id] === 'present' ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                   {attendanceData[balak._id] === 'present' ? 'Present' : 'Absent'}
                 </span>
               )}
            </div>
          </div>
        ))}
      </div>

      {mode === 'mark' && (
        <div className="fixed bottom-24 left-0 right-0 px-6">
          <button 
            onClick={handleSave} 
            disabled={!hasChanges || loading} 
            className={`w-full max-w-md mx-auto py-5 rounded-2xl font-black shadow-xl flex justify-center items-center gap-2 transition-all ${hasChanges ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-slate-200 text-slate-300'}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Save size={20} /> Save Attendance</>}
          </button>
        </div>
      )}
    </div>
  );
}