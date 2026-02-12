"use client";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";

export default function ResultSection({ result, onReset }: { result: any, onReset: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-20"
    >
      <header className="flex justify-between items-start">
        <div className="space-y-4">
          <h1 className="text-7xl font-black italic tracking-tighter leading-[0.8]">
            Analysis <br /> <span className="text-indigo-600">CV.</span>
          </h1>
          <p className="text-black/40 font-bold uppercase tracking-[0.2em] text-[10px]">
            Analysis ID: {new Date(result.createdAt).toLocaleDateString()}
          </p>
        </div>
        <button 
          onClick={onReset}
          className="px-8 py-4 border border-black/10 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all"
        >
          New Analysis
        </button>
      </header>

      {/* Missing Skills (Red Badges) */}
      <section className="p-10 bg-red-50 rounded-[3rem] border border-red-100">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500 mb-8 text-center">Missing Skill Detected!</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {result.missingSkills.map((skill: string, i: number) => (
            <span key={i} className="px-6 py-3 bg-white text-red-600 text-xs font-black rounded-full border border-red-200 shadow-sm uppercase tracking-wider">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Concrete Steps */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {result.steps.map((step: any, i: number) => (
          <div key={i} className="p-8 bg-slate-800 text-white rounded-[2.5rem] relative overflow-hidden group hover:scale-[1.02] transition-transform">
            <span className="absolute -right-2 -top-8 text-[120px] font-black opacity-10">0{i+1}</span>
            <h4 className="text-xl font-black mb-3 italic pr-10">{step.title}</h4>
            <p className="text-indigo-100 text-sm font-medium leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </section>

      {/* Interview Questions */}
      <section className="p-12 bg-black text-white rounded-[3rem]">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-10">Interview Questions</h3>
        <div className="space-y-8">
          {result.interviewQuestions.map((q: string, i: number) => (
            <div key={i} className="border-b border-white/10 pb-6 last:border-0 group">
              <p className="text-2xl font-bold italic leading-tight opacity-70 group-hover:opacity-100 transition-opacity">"{q}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Roadmap (Markdown Viewer) */}
      <section className="p-12 bg-white rounded-[3rem] border border-black/5 shadow-2xl shadow-black/[0.02] prose prose-indigo max-w-none">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-10">Roadmap</h3>
        <ReactMarkdown>{result.roadmapMarkdown}</ReactMarkdown>
      </section>
    </motion.div>
  );
}