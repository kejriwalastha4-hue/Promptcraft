import { motion } from 'motion/react';
import { Check, X, Lightbulb, ChartNoAxesColumnIncreasing } from 'lucide-react';
import { PromptAnalysisResult } from '../types/prompt';

interface PromptScoreProps {
  analysis: PromptAnalysisResult;
  compact?: boolean;
}

export default function PromptScore({ analysis, compact = false }: PromptScoreProps) {
  const { score, label, checklist, suggestions } = analysis;

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const scoreAccent =
    score >= 90
      ? {
          stroke: '#10B981',
          text: 'text-emerald-400',
          border: 'border-emerald-400/25',
          bg: 'bg-emerald-500/10',
        }
      : score >= 70
        ? {
            stroke: '#A855F7',
            text: 'text-[#C4B5FD]',
            border: 'border-[#A855F7]/25',
            bg: 'bg-[#7C3AED]/15',
          }
        : score >= 40
          ? {
              stroke: '#F59E0B',
              text: 'text-amber-300',
              border: 'border-amber-400/25',
              bg: 'bg-amber-500/10',
            }
          : {
              stroke: '#F43F5E',
              text: 'text-rose-300',
              border: 'border-rose-400/25',
              bg: 'bg-rose-500/10',
            };

  return (
    <div
      id="quality-analyzer"
      className="rounded-2xl border border-slate-400/15 bg-[#151B35] p-5 sm:p-6 space-y-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ChartNoAxesColumnIncreasing className="w-4 h-4 text-[#A855F7]" />
            <h3 className="text-lg font-bold text-[#F8FAFC]">Prompt Quality Score</h3>
          </div>
          <p className="text-sm text-[#A5B4D4] mt-1">
            Understand how complete and effective your prompt is.
          </p>
        </div>
      </div>

      {/* Score Dial + Quality Label */}
      <div className="flex flex-col sm:flex-row items-center gap-5 rounded-xl bg-[#10152A] border border-slate-400/15 p-4">
        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="rgba(148, 163, 184, 0.15)"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              stroke={scoreAccent.stroke}
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-extrabold text-[#F8FAFC] tabular-nums">{score}</span>
            <span className="text-[11px] text-[#A5B4D4] tabular-nums">/100</span>
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <p className="text-xs font-medium text-[#A5B4D4]">
            Prompt Quality: <span className="text-[#F8FAFC] font-semibold tabular-nums">{score}/100</span>
          </p>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${scoreAccent.bg} ${scoreAccent.border} ${scoreAccent.text}`}
          >
            <span>{label}</span>
          </div>
          <p className="text-xs text-[#A5B4D4] leading-relaxed">
            Scored via client-side heuristic checks across 7 structural prompt components.
          </p>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#A5B4D4]">
          Structural Checklist
        </p>
        <ul className={`grid ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'} gap-2`}>
          {checklist.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-lg bg-[#10152A]/70 border border-slate-400/10 px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                {item.passed ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <X className="w-3.5 h-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                )}
                <span className={item.passed ? 'text-[#F8FAFC]' : 'text-[#A5B4D4]'}>
                  {item.label}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#A5B4D4] tabular-nums shrink-0">
                {item.points}/{item.maxPoints}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Improvement Suggestions */}
      <div className="space-y-2 pt-1 border-t border-slate-400/15">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD]">
          <Lightbulb className="w-3.5 h-3.5 text-[#A855F7]" />
          <span>Improvement Suggestions</span>
        </div>
        <ul className="space-y-1.5">
          {suggestions.map((suggestion, idx) => (
            <li key={idx} className="text-xs text-[#A5B4D4] leading-relaxed flex items-start gap-2">
              <span className="text-[#A855F7] mt-0.5" aria-hidden="true">
                •
              </span>
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
