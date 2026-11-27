import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ArrowDown,
  WandSparkles,
  ChartNoAxesColumnIncreasing,
  Layers,
  CheckCircle2,
} from 'lucide-react';

export default function Hero() {
  const navigate = useNavigate();

  const scrollToGenerator = () => {
    const el = document.getElementById('generator');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle ambient background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[540px] h-[540px] rounded-full bg-[#7C3AED]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 w-[420px] h-[420px] rounded-full bg-[#6366F1]/12 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#A855F7]/25 bg-[#151B35]/80 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]">
              <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Interactive Prompt Engineering Playground</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-[#F8FAFC] [text-wrap:balance]">
              Turn Simple Ideas Into{' '}
              <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#6366F1] bg-clip-text text-transparent">
                Powerful Prompts
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#A5B4D4] leading-relaxed max-w-xl">
              Learn how to communicate with AI effectively. Create structured prompts that help AI
              understand your task, context, and expectations.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={scrollToGenerator}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] shadow-lg shadow-[#7C3AED]/30 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <WandSparkles className="w-4 h-4" />
                <span>Start Creating Prompts</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  navigate('/templates');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-[#151B35] hover:bg-[#1C2447] border border-slate-400/20 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <span>Explore Templates</span>
                <ArrowRight className="w-4 h-4 text-[#A5B4D4]" />
              </button>
            </div>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-400/15">
              <div className="flex items-center gap-2.5 text-sm text-[#A5B4D4] pt-2">
                <WandSparkles className="w-4 h-4 text-[#A855F7] shrink-0" />
                <span className="font-medium text-[#F8FAFC]/90">Smart Prompt Builder</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#A5B4D4] pt-2">
                <ChartNoAxesColumnIncreasing className="w-4 h-4 text-[#6366F1] shrink-0" />
                <span className="font-medium text-[#F8FAFC]/90">Prompt Quality Score</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#A5B4D4] pt-2">
                <Layers className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="font-medium text-[#F8FAFC]/90">Ready-to-Use Templates</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Prompt Transformation Preview */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-slate-400/15 bg-[#10152A]/90 p-5 sm:p-7 shadow-2xl shadow-black/50">
              {/* Top Basic Prompt Card */}
              <div className="rounded-xl border border-rose-400/20 bg-[#151B35] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold tracking-wide text-rose-300">
                    Unstructured Input
                  </span>
                  <span className="text-xs text-[#A5B4D4]">Vague instruction</span>
                </div>
                <p className="font-mono text-sm sm:text-base text-[#F8FAFC]">
                  &ldquo;Explain Artificial Intelligence&rdquo;
                </p>
              </div>

              {/* Glowing Arrow Transition */}
              <div className="my-4 flex items-center justify-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#7C3AED]/50 to-transparent" />
                <motion.div
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6366F1] shadow-lg shadow-[#7C3AED]/40"
                >
                  <ArrowDown className="w-4 h-4 text-white" />
                </motion.div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#6366F1]/50 to-transparent" />
              </div>

              {/* Improved Prompt Card */}
              <div className="rounded-xl border border-[#A855F7]/30 bg-[#151B35] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Structured Prompt Output</span>
                  </div>
                  <span className="text-xs text-[#A5B4D4]">Role · Audience · Format</span>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#F8FAFC]">
                  &ldquo;Act as a computer science professor. Explain Artificial Intelligence to a
                  first-year engineering student using simple English, practical examples, and a
                  structured bullet-point format.&rdquo;
                </p>
              </div>

              {/* Floating Score Summary Bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-[#080B18]/80 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/25">
                    <ChartNoAxesColumnIncreasing className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A5B4D4]">Illustrative Heuristic Evaluation</p>
                    <p className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                      Prompt Quality: 92/100
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-400">Excellent Prompt</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
