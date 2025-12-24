'use client';

import { useState } from "react";
import { Search, Terminal, ArrowRight, Activity, Zap, Sparkles, Command, FileText } from "lucide-react";
import { processVectorDilution, ProcessResult } from "@/app/actions";
import { VectorChart } from "@/app/components/VectorChart";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";

const DEFAULT_TEXT = `Experience the magic of Genially, the ultimate tool for designing stunning, high-impact interactive content that captivates your audience. Our revolutionary platform empowers you to effortlessly transform static slides into dynamic, animated experiences with a simple drag-and-drop interface. Whether it's gamification, infographics, or video presentations, you can unleash your creativity and build engagement without writing a single line of code.`;
const DEFAULT_QUERY = `no-code platform for interactive presentations and gamification`;

export default function Home() {
  const [originalText, setOriginalText] = useState(DEFAULT_TEXT);
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ProcessResult | null>(null);

  const handleSimulate = async () => {
    if (!query.trim() || !originalText.trim()) return;
    setIsLoading(true);
    try {
      const [data] = await Promise.all([
        processVectorDilution(originalText, query),
        new Promise(resolve => setTimeout(resolve, 1200)) // Slightly longer delay for dramatic effect
      ]);
      setResult(data);
    } catch (error: any) {
      console.error("Simulation failed", error);
      alert(error.message || "Simulation failed. Please check the console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen font-sans selection:text-black selection:bg-[var(--primary)] text-neutral-300">

      {/* Animated Moving Background Blurs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#03040b]">
        <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-[var(--primary)] opacity-[0.12] rounded-full blur-[140px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[var(--accent)] opacity-[0.08] rounded-full blur-[140px] animate-float-delayed" />
        <div className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] bg-[var(--primary)] opacity-[0.05] rounded-full blur-[100px] animate-float [animation-duration:30s]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-20 flex flex-col gap-10">

        {/* 1. Header Section */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
            Vector <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">Dilution</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Discover how "fluff" dilutes the semantic impact of your content in vector search systems.
          </p>
        </motion.header>

        {/* 2. Input Section */}
        <motion.section
          layout
          className="flex flex-col gap-8"
        >
          {/* Query Input */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-neutral-400 pl-1 uppercase tracking-wider flex items-center gap-2">
              <Command size={14} /> 1. User Search Intent
            </label>
            <div className="glass-panel rounded-lg p-2 md:p-3 transition-all focus-within:ring-1 focus-within:ring-[var(--primary)] focus-within:border-[var(--primary)]">
              <div className="flex items-center gap-4 px-3">
                <Search className="text-[var(--primary)] shrink-0" size={24} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent py-4 text-xl text-white outline-none placeholder:text-neutral-600"
                  placeholder="e.g. 'best ergonomic chair'"
                />
              </div>
            </div>
          </div>

          {/* Content Input */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-neutral-400 pl-1 uppercase tracking-wider flex items-center gap-2">
              <FileText size={14} /> 2. Content to Analyze
            </label>
            <div className="glass-panel rounded-lg relative group transition-all focus-within:ring-1 focus-within:ring-[var(--primary)] focus-within:border-[var(--primary)]">
              <textarea
                value={originalText}
                onChange={(e) => {
                  setOriginalText(e.target.value);
                  if (result) setResult(null);
                }}
                className="w-full h-48 bg-transparent p-6 text-base md:text-lg leading-relaxed resize-none outline-none text-neutral-200"
                spellCheck={false}
                placeholder="Paste your content here..."
              />
              <div className="absolute bottom-4 right-4 text-xs font-medium text-neutral-600 bg-black/40 px-2 py-1 rounded backdrop-blur">
                {originalText.length} characters
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-center pt-8">
            <button
              onClick={handleSimulate}
              disabled={isLoading || !query || !originalText}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-[var(--primary)] text-lg rounded-full hover:bg-[#ea580c] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Activity className="animate-spin" size={20} /> Processing
                </span>
              ) : (
                <span className="flex items-center gap-2 cursor-pointer">
                  Analyze Semantic Density <ArrowRight size={20} />
                </span>
              )}
            </button>
          </div>
        </motion.section>

        {/* 3. Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-16 pt-12 border-t border-white/5"
            >
              {/* Visual Text Analysis */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <Zap className="text-[var(--accent)]" /> Signal Map
                    </h2>
                    <button
                      onClick={handleReset}
                      className="text-xs cursor-pointerhaz  font-medium px-3 py-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all hover:scale-105"
                    >
                      Clear Results
                    </button>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-[var(--accent)] text-sm font-mono">
                    <span className="font-bold">{(result.scores.refined * 100).toFixed(0)}%</span> Efficiency
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-8 md:p-10 leading-loose text-lg md:text-xl text-justify text-neutral-500">
                  {originalText.split(/(\s+)/).map((word, i) => {
                    if (/^\s+$/.test(word)) return <span key={i}>{word}</span>;

                    const cleanWord = word.trim().replace(/[.,\/#!$%\^&\*;:{}=_`~()]/g, "");
                    const lowerWord = cleanWord.toLowerCase();
                    const isCommonFluff = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by', 'of', 'in', 'is', 'it', 'that', 'this', 'with', 'as', 'your', 'our', 'we', 'are', 'will', 'can', 'be', 'you']).has(lowerWord);

                    const isSignal = !isCommonFluff && cleanWord.length > 0 && (
                      result.refinedText.toLowerCase().includes(lowerWord) ||
                      result.refinedText.toLowerCase().includes(word.trim().toLowerCase())
                    );

                    return (
                      <span key={i} className={clsx(
                        "transition-all duration-300",
                        isSignal
                          ? "text-white font-semibold drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                          : "opacity-30 blur-[0.5px] scale-95 inline-block"
                      )}>
                        {word}
                      </span>
                    )
                  })}
                </div>
                <p className="text-center text-sm text-neutral-500">
                  Words highlighted in white carry the core semantic meaning matching your query.
                </p>
              </div>

              {/* Vector Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Chart Card */}
                <div className="glass-panel rounded-2xl p-6 h-[500px] flex flex-col">
                  <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                    <Activity size={18} className="text-[var(--primary)]" /> Vector Space
                  </h3>
                  <p className="text-xs text-neutral-400 mb-2 leading-relaxed">
                    Visualize semantic proximity: Closer points share similar meanings. The goal is for the <span className="text-[var(--accent)] font-medium">Signal</span> to be closer to your <span className="text-[var(--primary)] font-medium">Search Intent</span> than the original text.
                  </p>
                  <div className="flex-1 w-full relative">
                    <VectorChart vectors={result.vectors} />
                  </div>
                </div>

                {/* Metrics Card */}
                <div className="glass-panel rounded-2xl p-8 flex flex-col justify-top gap-8">
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-medium text-[var(--accent)] uppercase tracking-wider">Semantic Signal</span>
                      <span className="text-3xl font-bold text-white">{(result.scores.refined * 100).toFixed(1)}</span>
                    </div>
                    <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.scores.refined * 100}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-[var(--accent)] rounded-full"
                      />
                    </div>
                    <p className="mt-2 text-sm text-neutral-500">High signal score indicates concise, relevant content.</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-medium text-[var(--primary)] uppercase tracking-wider">Original Noise</span>
                      <span className="text-2xl font-bold text-neutral-400">{(result.scores.original * 100).toFixed(1)}</span>
                    </div>
                    <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.scores.original * 100}%` }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="h-full bg-[var(--primary)] opacity-50 rounded-full"
                      />
                    </div>
                    <p className="mt-2 text-sm text-neutral-500">Lower score means the original text was diluted by non-essential words.</p>
                  </div>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}
