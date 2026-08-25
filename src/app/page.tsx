"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Lightbulb,
  PenTool,
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RotateCcw,
} from "lucide-react";

type Section = "cover" | "materi" | "contoh" | "latihan" | "kuis" | "selesai";

const questions = [
  {
    q: "Nilai x dari persamaan 2x + 5 = 13 adalah ...",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "2x + 5 = 13 → 2x = 13 - 5 → 2x = 8 → x = 4",
  },
  {
    q: "Persamaan 3x - 7 = 8, maka x = ...",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "3x - 7 = 8 → 3x = 15 → x = 5",
  },
  {
    q: "Jika 5x = 20, maka x = ...",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "5x = 20 → x = 20 ÷ 5 → x = 4",
  },
  {
    q: "Persamaan x/2 + 3 = 7, nilai x adalah ...",
    options: ["6", "7", "8", "9"],
    answer: 2,
    explanation: "x/2 + 3 = 7 → x/2 = 4 → x = 8",
  },
  {
    q: "Nilai x dari 4x + 2 = 3x + 9 adalah ...",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "4x + 2 = 3x + 9 → 4x - 3x = 9 - 2 → x = 7",
  },
];

export default function EModulPage() {
  const [section, setSection] = useState<Section>("cover");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const progressMap: Record<Section, number> = {
    cover: 0,
    materi: 20,
    contoh: 40,
    latihan: 60,
    kuis: 80,
    selesai: 100,
  };

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[quizIndex].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (quizIndex < questions.length - 1) {
      setQuizIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowResult(true);
      setSection("selesai");
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setShowResult(false);
    setSection("cover");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-slate-800 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-sky-400 to-indigo-500"
          animate={{ width: `${progressMap[section]}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <main className="flex-1 flex items-center justify-center p-4 md:p-8 pt-8">
        <AnimatePresence mode="wait">
          {/* ===== COVER ===== */}
          {section === "cover" && (
            <motion.div
              key="cover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-lg w-full text-center"
            >
              <div className="glass rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                  E-Modul Matematika
                </h1>
                <p className="text-slate-300 text-lg mb-2">Persamaan Linear Satu Variabel</p>
                <p className="text-slate-400 text-sm mb-8">Untuk siswa SMP Kelas 7–8</p>

                <div className="flex flex-wrap justify-center gap-2 mb-8 text-xs">
                  <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                    Interaktif
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Ada Kuis
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Langsung Feedback
                  </span>
                </div>

                <button
                  onClick={() => setSection("materi")}
                  className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold hover:opacity-90 transition active:scale-95"
                >
                  Mulai Belajar
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </button>
              </div>
              <p className="mt-6 text-slate-500 text-xs">Contoh portfolio e-modul interaktif · OlahData</p>
            </motion.div>
          )}

          {/* ===== MATERI ===== */}
          {section === "materi" && (
            <motion.div
              key="materi"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="max-w-2xl w-full"
            >
              <div className="glass rounded-3xl p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-sky-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Apa itu Persamaan Linear?</h2>
                    <p className="text-slate-400 text-sm">Materi inti</p>
                  </div>
                </div>

                <div className="space-y-5 text-slate-200 leading-relaxed">
                  <p>
                    <strong className="text-sky-300">Persamaan Linear Satu Variabel (PLSV)</strong> adalah
                    persamaan yang hanya memiliki <em>satu peubah</em> (variabel) dan pangkat tertinggi
                    variabelnya adalah <strong>1</strong>.
                  </p>

                  <div className="bg-slate-800/60 rounded-2xl p-5 border border-slate-700">
                    <p className="text-sm text-slate-400 mb-2">Bentuk umum:</p>
                    <p className="text-2xl font-mono text-center text-sky-300">ax + b = c</p>
                    <p className="text-xs text-slate-500 text-center mt-2">a, b, c bilangan real · a ≠ 0</p>
                  </div>

                  <div>
                    <p className="font-semibold text-white mb-2">Ciri-ciri PLSV:</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        Hanya ada satu variabel (biasanya x)
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        Pangkat variabel = 1 (tidak ada x², x³, dst)
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        Bisa diselesaikan dengan operasi hitung biasa
                      </li>
                    </ul>
                  </div>

                  <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-2xl p-4">
                    <p className="text-sm text-indigo-200">
                      <strong>Contoh:</strong> 2x + 3 = 11 · 5x − 4 = 16 · x/3 + 2 = 5
                    </p>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setSection("cover")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-slate-400 hover:text-white transition"
                  >
                    <ArrowLeft className="w-4 h-4" /> Kembali
                  </button>
                  <button
                    onClick={() => setSection("contoh")}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-sky-500 text-white font-medium hover:bg-sky-400 transition"
                  >
                    Lanjut Contoh <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ===== CONTOH ===== */}
          {section === "contoh" && (
            <motion.div
              key="contoh"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="max-w-2xl w-full"
            >
              <div className="glass rounded-3xl p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <PenTool className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Contoh Penyelesaian</h2>
                    <p className="text-slate-400 text-sm">Ikuti langkah demi langkah</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-800/70 rounded-2xl p-5">
                    <p className="text-amber-300 font-semibold mb-3">Soal: 3x + 4 = 19</p>
                    <ol className="space-y-3 text-sm text-slate-200">
                      <li className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-sky-500/30 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0">1</span>
                        <span>Pindahkan +4 ke ruas kanan (jadi −4)<br /><code className="text-sky-300">3x = 19 − 4</code></span>
                      </li>
                      <li className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-sky-500/30 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0">2</span>
                        <span>Hitung ruas kanan<br /><code className="text-sky-300">3x = 15</code></span>
                      </li>
                      <li className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-sky-500/30 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0">3</span>
                        <span>Bagi kedua ruas dengan 3<br /><code className="text-sky-300">x = 15 ÷ 3 = 5</code></span>
                      </li>
                    </ol>
                    <div className="mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-center">
                      <span className="text-emerald-300 font-bold text-lg">x = 5</span>
                    </div>
                  </div>

                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 text-sm text-indigo-200">
                    <strong>Tips:</strong> Selalu lakukan operasi yang sama di kedua ruas agar persamaan tetap seimbang!
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setSection("materi")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-slate-400 hover:text-white transition"
                  >
                    <ArrowLeft className="w-4 h-4" /> Materi
                  </button>
                  <button
                    onClick={() => setSection("latihan")}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-sky-500 text-white font-medium hover:bg-sky-400 transition"
                  >
                    Coba Latihan <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ===== LATIHAN ===== */}
          {section === "latihan" && (
            <motion.div
              key="latihan"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="max-w-2xl w-full"
            >
              <div className="glass rounded-3xl p-6 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Latihan Cepat</h2>
                    <p className="text-slate-400 text-sm">Coba kerjakan sendiri dulu</p>
                  </div>
                </div>

                <div className="space-y-4 text-slate-200">
                  <p>Selesaikan persamaan berikut di kertas atau di kepala:</p>
                  <div className="grid gap-3">
                    {[
                      "2x + 6 = 14 → x = ?",
                      "5x − 3 = 12 → x = ?",
                      "x/4 + 1 = 3 → x = ?",
                    ].map((s, i) => (
                      <div key={i} className="bg-slate-800/60 rounded-xl p-4 font-mono text-sky-200">
                        {s}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-400">
                    Jawaban: 4 · 3 · 8 — Kalau sudah yakin, lanjut ke kuis interaktif!
                  </p>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setSection("contoh")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-slate-400 hover:text-white transition"
                  >
                    <ArrowLeft className="w-4 h-4" /> Contoh
                  </button>
                  <button
                    onClick={() => {
                      setQuizIndex(0);
                      setSelected(null);
                      setAnswered(false);
                      setScore(0);
                      setSection("kuis");
                    }}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-500 to-indigo-600 text-white font-medium hover:opacity-90 transition"
                  >
                    Mulai Kuis <Trophy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ===== KUIS ===== */}
          {section === "kuis" && !showResult && (
            <motion.div
              key={`kuis-${quizIndex}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-lg w-full"
            >
              <div className="glass rounded-3xl p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-slate-400">
                    Soal {quizIndex + 1} dari {questions.length}
                  </span>
                  <span className="text-sm font-medium text-sky-300">Skor: {score}</span>
                </div>

                <h3 className="text-lg font-semibold mb-6 leading-relaxed">
                  {questions[quizIndex].q}
                </h3>

                <div className="space-y-3">
                  {questions[quizIndex].options.map((opt, idx) => {
                    let style = "bg-slate-800/70 border-slate-600 hover:border-sky-500/50";
                    if (answered) {
                      if (idx === questions[quizIndex].answer) {
                        style = "bg-emerald-500/20 border-emerald-400";
                      } else if (idx === selected) {
                        style = "bg-red-500/20 border-red-400";
                      } else {
                        style = "bg-slate-800/40 border-slate-700 opacity-50";
                      }
                    } else if (selected === idx) {
                      style = "bg-sky-500/20 border-sky-400";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        disabled={answered}
                        className={`w-full text-left px-5 py-3.5 rounded-xl border transition flex items-center justify-between ${style}`}
                      >
                        <span>{opt}</span>
                        {answered && idx === questions[quizIndex].answer && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        )}
                        {answered && idx === selected && idx !== questions[quizIndex].answer && (
                          <XCircle className="w-5 h-5 text-red-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 p-4 rounded-xl bg-slate-800/80 text-sm text-slate-300"
                  >
                    <strong className="text-sky-300">Pembahasan:</strong>{" "}
                    {questions[quizIndex].explanation}
                  </motion.div>
                )}

                {answered && (
                  <button
                    onClick={nextQuestion}
                    className="mt-6 w-full py-3 rounded-xl bg-sky-500 text-white font-semibold hover:bg-sky-400 transition flex items-center justify-center gap-2"
                  >
                    {quizIndex < questions.length - 1 ? "Soal Berikutnya" : "Lihat Hasil"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* ===== SELESAI ===== */}
          {section === "selesai" && (
            <motion.div
              key="selesai"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md w-full text-center"
            >
              <div className="glass rounded-3xl p-8 md:p-10">
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Kuis Selesai!</h2>
                <p className="text-slate-400 mb-6">Kamu sudah menyelesaikan e-modul ini</p>

                <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                  {score}/{questions.length}
                </div>
                <p className="text-slate-400 text-sm mb-8">
                  {score === questions.length
                    ? "Sempurna! Kamu jago banget 🔥"
                    : score >= 3
                    ? "Bagus! Sudah paham materinya"
                    : "Masih perlu latihan lagi, semangat!"}
                </p>

                <button
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-700 hover:bg-slate-600 text-white font-medium transition"
                >
                  <RotateCcw className="w-4 h-4" /> Ulangi dari Awal
                </button>
              </div>
              <p className="mt-6 text-slate-500 text-xs">
                E-modul interaktif · Portfolio project oleh OlahData
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
