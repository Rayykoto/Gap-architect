"use client";
import { useState } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import InputSection from "./components/InputSection";
import ResultSection from "./components/ResultSection";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Jalankan analisis baru
  const handleAnalyze = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("cv", file!);
    formData.append("jd", jd);
    try {
      const res = await axios.post("http://localhost:4000/analyze", formData);
      setResult(res.data);
    } catch (err) { alert("Analysis failed"); }
    finally { setLoading(false); }
  };

  // Api untuk memanggil history
  const handleSelectHistory = async (id: string) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:4000/analysis/${id}`);
      setResult(res.data);
    } catch (err) { alert("Failed to load history"); }
    finally { setLoading(false); }
  };

  // app/page.tsx
return (
  <div className="flex w-full min-h-screen bg-[#fafafa]">
    <Sidebar onSelect={handleSelectHistory} activeId={result?.id} />
    
    <main className="flex-1 px-8 md:px-20 py-20 max-w-6xl mx-auto">
      {/* Tampilkan Loading State secara terpisah */}
      {loading ? (
        <div className="h-[600px] flex items-center justify-center italic font-black text-3xl animate-pulse text-indigo-500">
          Please wait the resume is being analyzed....
        </div>
      ) : result ? (
        /* Hanya render ResultSection jika result TIDAK null */
        <ResultSection 
          result={result} 
          onReset={() => {
            setResult(null);
            setFile(null);
            setJd("");
          }} 
        />
      ) : (
        /* Tampilkan InputSection jika tidak loading dan tidak ada result */
        <InputSection 
          file={file} setFile={setFile} 
          jd={jd} setJd={setJd} 
          onAnalyze={handleAnalyze} 
          loading={loading} 
        />
      )}
    </main>
  </div>
);
}