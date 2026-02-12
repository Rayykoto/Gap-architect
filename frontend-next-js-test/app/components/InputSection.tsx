"use client";
export default function InputSection({ 
  file, setFile, jd, setJd, onAnalyze, loading }: any) {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-4">
        <h1 className="text-7xl font-black italic tracking-tighter leading-[0.8]">
          READY TO CHECK <br /> <span className="text-indigo-600">RESUME?</span>
        </h1>
        <p className="text-black/40 font-bold uppercase tracking-[0.2em] text-[10px]">Step 01: Drop your CV & 02: Input Job Description</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="relative border-2 border-dashed border-black/10 rounded-[2.5rem] p-12 text-center hover:border-indigo-500 transition-all">
          <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
          <p className="font-black text-lg">{file ? file.name : "DROP RESUME PDF"}</p>
        </div>

        <textarea 
          value={jd} onChange={(e) => setJd(e.target.value)}
          placeholder="PASTE JOB DESCRIPTION HERE..."
          className="w-full h-48 bg-white border border-black/10 rounded-[2.5rem] p-8 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all resize-none font-bold"
        />

        <button 
          onClick={onAnalyze} disabled={loading}
          className="h-20 bg-black text-white rounded-[2.5rem] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all active:scale-95 disabled:opacity-30"
        >
          {loading ? "LOADING..." : "ANALYSIS YOUR RESUME"}
        </button>
      </div>
    </div>
  );
}