import express from 'express';
import cors from 'cors'; 
import multer from 'multer';
import { PrismaClient } from './prisma/generated-client';
import { GoogleGenerativeAI } from "@google/generative-ai";
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();
const pdf = require("pdf-parse-fork");

const app = express();
const prisma = new PrismaClient();
const upload = multer();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

app.use(cors()); 
app.use(express.json());

app.post('/analyze', upload.single('cv'), async (req, res) => {
  try {
    const file = req.file;
    const jd = req.body.jd;

    if (!file || !jd) return res.status(400).json({ error: "Data tidak lengkap" });

    // Semantic Diff Engine: Ekstrak PDF
    const pdfData = await pdf(file.buffer);
    const resumeText = pdfData.text;

    // Caching Logic: Berdasarkan Content Hash
    const contentHash = crypto.createHash('sha256').update(resumeText + jd).digest('hex');
    const existing = await prisma.analysis.findUnique({ where: { contentHash } });

    if (existing) {
      console.log("✅ CACHE HIT: Mengambil dari PostgreSQL");
      return res.json(existing);
    }

    // AI Logic: Prompt diperketat untuk 3 Steps & 3 Questions
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
    const prompt = `
      Analyze the career gap between this Resume and Job Description.
      RESUME: ${resumeText}
      JD: ${jd}
      
      Return ONLY a JSON object with this exact structure:
      {
        "missingSkills": ["skill1", "skill2"],
        "steps": [
          {"title": "Step 1", "desc": "..."},
          {"title": "Step 2", "desc": "..."},
          {"title": "Step 3", "desc": "..."}
        ],
        "questions": ["Q1", "Q2", "Q3"],
        "roadmapMarkdown": "### Growth Roadmap\\n..."
      }
      Constraint: Exactly 3 steps and 3 questions. Use Markdown for roadmapMarkdown.
    `;

    const result = await model.generateContent(prompt);
    let responseText = result.response.text();

    // Validation Layer: Membersihkan Respon AI dari teks tambahan
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("AI tidak memberikan format JSON valid");
    
    const aiData = JSON.parse(jsonMatch[0]);

    // Validasi jumlah data (Constraint 3 steps/questions)
    if (aiData.steps.length !== 3 || aiData.questions.length !== 3) {
      throw new Error("AI tidak memenuhi batasan 3 langkah/pertanyaan");
    }

    // Simpan ke PostgreSQL (Sesuai Schema Anda)
    const saved = await prisma.analysis.create({
      data: {
        contentHash,
        resumeText,
        jdText: jd,
        missingSkills: aiData.missingSkills,
        steps: aiData.steps,
        interviewQuestions: aiData.questions, 
        roadmapMarkdown: aiData.roadmapMarkdown 
      }
    });

    res.json(saved);

  } catch (error: any) {
    console.error("❌ ERROR DETAIL:", error.message);
    res.status(500).json({ error: "Gagal memproses analisis.", details: error.message });
  }
});

app.get('/history', async (req, res) => {
  try {
    const history = await prisma.analysis.findMany({
      orderBy: { createdAt: 'desc' },
      select: { id: true, createdAt: true, jdText: true }
    });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

app.get('/analysis/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const detail = await prisma.analysis.findUnique({
      where: { id }
    });
    if (!detail) return res.status(404).json({ error: "Not found" });
    res.json(detail);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch detail" });
  }
});

app.listen(4000, () => console.log("✅ Express Backend running on http://localhost:4000"));