import { motion } from 'motion/react';
import { ArrowRight, ArrowDown, AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import { COMPARISON_EXAMPLE } from '../data/promptExamples';
import { GeneratorFormValues } from '../types/prompt';

interface PromptComparisonProps {
  onTryItYourself: (preset: GeneratorFormValues) => void;
}

export default function PromptComparison({ onTryItYourself }: PromptComparisonProps) {
  return (
    <section className="py-16 sm:py-20 border-t border-slate-400/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
            See the Power of Prompt Engineering
          </h2>
          <p className="text-base text-[#A5B4D4]">
            Small changes in instructions can make a big difference.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-11 gap-5 items-stretch">
          {/* Basic Prompt Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-rose-400/25 bg-[#151B35] p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-rose-300 text-sm font-bold">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{COMPARISON_EXAMPLE.basic.label}</span>
                </div>
                <span className="text-xs text-[#A5B4D4]">Low Context</span>
              </div>

              <div className="rounded-xl bg-[#080B18]/80 border border-rose-400/15 p-4">
                <p className="font-mono text-sm sm:text-base text-[#F8FAFC]">
                  &ldquo;{COMPARISON_EXAMPLE.basic.prompt}&rdquo;
                </p>
              </div>
            </div>

            <p className="text-sm text-[#A5B4D4] leading-relaxed">
              {COMPARISON_EXAMPLE.basic.description}
            </p>
          </motion.div>

          {/* Animated Arrow */}
          <div className="lg:col-span-1 flex items-center justify-center py-1">
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6366F1] shadow-lg shadow-[#7C3AED]/30"
              aria-hidden="true"
            >
              <ArrowRight className="w-5 h-5 text-white" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6366F1] shadow-lg shadow-[#7C3AED]/30"
              aria-hidden="true"
            >
              <ArrowDown className="w-5 h-5 text-white" />
            </motion.div>
          </div>

          {/* Improved Prompt Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-emerald-400/25 bg-[#151B35] p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{COMPARISON_EXAMPLE.improved.label}</span>
                </div>
                <span className="text-xs text-[#C4B5FD]">Role · Audience · Format</span>
              </div>

              <div className="rounded-xl bg-[#080B18]/80 border border-[#A855F7]/25 p-4">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#F8FAFC]">
                  &ldquo;{COMPARISON_EXAMPLE.improved.prompt}&rdquo;
                </p>
              </div>
            </div>

            <p className="text-sm text-[#A5B4D4] leading-relaxed">
              {COMPARISON_EXAMPLE.improved.description}
            </p>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center text-center space-y-4">
          <p className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
            Better Instructions = Better Results
          </p>
          <button
            type="button"
            onClick={() => onTryItYourself(COMPARISON_EXAMPLE.generatorPreset)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] shadow-lg shadow-[#7C3AED]/30 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Try It Yourself</span>
          </button>
        </div>
      </div>
    </section>
  );
}
