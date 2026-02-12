"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Sidebar({ onSelect, activeId }: { onSelect: (id: string) => void, activeId?: string }) {
  const [history, setHistory] = useState<any[]>([]);

  const fetchHistory = () => {
    axios.get("http://localhost:4000/history")
      .then(res => setHistory(res.data))
      .catch(err => (err));
  };

  useEffect(() => {
    fetchHistory();
    const interval = setInterval(fetchHistory, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-72 h-screen bg-white border-r border-black/5 flex flex-col sticky top-0 overflow-hidden">
      <div className="p-8 border-b border-black/5">
        <h2 className="text-xs font-black uppercase tracking-[0.3em] opacity-30">History</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {history.map((item) => (
          <button 
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`w-full text-left p-4 rounded-2xl transition-all group border-b border-black/5 ${
              activeId === item.id ? 'bg-black text-white' : 'hover:bg-black/5'
            }`}
          >
            <p className="text-[9px] font-bold opacity-40 mb-1">
              {new Date(item.createdAt).toLocaleDateString()}
            </p>
            <p className="font-bold text-xs truncate uppercase tracking-tight">
              {item.jdText || "Untitled Analysis"}
            </p>
          </button>
        ))}
      </div>
    </aside>
  );
}