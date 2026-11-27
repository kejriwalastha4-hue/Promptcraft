import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Loader2, AlertCircle, SlidersHorizontal } from 'lucide-react';
import {
  GeneratorFormValues,
  PromptCategory,
  TargetAudience,
  DetailLevel,
  SavedPrompt,
} from '../types/prompt';
import { buildStructuredPrompt } from '../utils/promptBuilder';
import { analyzePrompt } from '../utils/promptAnalyzer';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './Toast';
import PromptResult from './PromptResult';
import PromptScore from './PromptScore';

const LOADING_STEPS = [
  'Understanding your task...',
  'Adding context...',
  'Structuring your instructions...',
  'Your prompt is ready!',
];

const DEFAULT_FORM: GeneratorFormValues = {
  task: '',
  category: 'Education',
  tone: 'Professional',
  outputFormat: 'Bullet Points',
  audience: 'College Student',
  detailLevel: 'Detailed',
  includeExamples: true,
  additionalInstructions: '',
};

interface PromptGeneratorProps {
  externalPreset?: GeneratorFormValues | null;
  onPresetConsumed?: () => void;
}

export default function PromptGenerator({
  externalPreset,
  onPresetConsumed,
}: PromptGeneratorProps) {
  const { showToast } = useToast();
  const [form, setForm] = useLocalStorage<GeneratorFormValues>(
    'promptcraft_generator_prefs',
    DEFAULT_FORM
  );
  const [savedPrompts, setSavedPrompts] = useLocalStorage<SavedPrompt[]>(
    'promptcraft_history',
    []
  );

  const [error, setError] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [variantIndex, setVariantIndex] = useState(0);

  // Handle incoming preset from Comparison "Try It Yourself" or Prompt Lab "Use in Generator"
  useEffect(() => {
    if (!externalPreset) return;
    setForm(externalPreset);
    setError('');
    const prompt = buildStructuredPrompt(externalPreset, 0);
    setGeneratedPrompt(prompt);
    setVariantIndex(0);
    onPresetConsumed?.();
  }, [externalPreset, onPresetConsumed, setForm]);

  const analysis = useMemo(() => {
    return analyzePrompt(generatedPrompt);
  }, [generatedPrompt]);

  const validateTask = (rawTask: string): string | null => {
    const trimmed = rawTask.trim();
    if (!trimmed) {
      return 'Please describe what you want AI to do.';
    }
    if (trimmed.length < 3) {
      return 'Please enter at least 3 characters for your task description.';
    }
    if (trimmed.length > 500) {
      return 'Task description must be 500 characters or fewer.';
    }
    return null;
  };

  const runGeneration = (nextVariantIndex: number) => {
    const trimmedTask = form.task.trim();
    const validationError = validateTask(trimmedTask);
    if (validationError) {
      setError(validationError);
      return;
    }

    const cleanedForm: GeneratorFormValues = {
      ...form,
      task: trimmedTask,
      additionalInstructions: form.additionalInstructions.trim(),
    };
    setForm(cleanedForm);
    setError('');
    setIsGenerating(true);
    setLoadingStepIndex(0);

    window.setTimeout(() => setLoadingStepIndex(1), 260);
    window.setTimeout(() => setLoadingStepIndex(2), 540);
    window.setTimeout(() => setLoadingStepIndex(3), 820);
    window.setTimeout(() => {
      const result = buildStructuredPrompt(cleanedForm, nextVariantIndex);
      setGeneratedPrompt(result);
      setIsGenerating(false);
    }, 1050);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVariantIndex(0);
    runGeneration(0);
  };

  const handleRegenerate = () => {
    const nextIdx = variantIndex + 1;
    setVariantIndex(nextIdx);
    runGeneration(nextIdx);
  };

  const handleSaveToHistory = () => {
    if (!generatedPrompt) return;
    const rawTitle = form.task.trim() || 'Structured Prompt';
    const title = rawTitle.length > 64 ? `${rawTitle.slice(0, 61)}...` : rawTitle;

    const newEntry: SavedPrompt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      category: form.category,
      prompt: generatedPrompt,
      score: analysis.score,
      savedAt: new Date().toISOString(),
      source: 'Generator',
    };

    setSavedPrompts((prev) => [newEntry, ...prev]);
    showToast('Prompt saved to history.', 'success');
  };

  const charCount = form.task.length;

  return (
    <section id="generator" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7] mb-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Interactive Prompt Builder</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
            Create Your Perfect Prompt
          </h2>
          <p className="text-base text-[#A5B4D4] mt-2.5 leading-relaxed">
            Describe your idea and let PromptCraft structure it into a professional AI prompt.
          </p>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 rounded-2xl border border-slate-400/15 bg-[#10152A] p-5 sm:p-7 space-y-5 shadow-2xl shadow-black/35"
          >
            {/* Input 1: Task Description */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="task-input" className="text-sm font-semibold text-[#F8FAFC]">
                  What do you want AI to do? <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    charCount > 500 ? 'text-rose-400' : 'text-[#A5B4D4]'
                  }`}
                >
                  {charCount}/500
                </span>
              </div>
              <textarea
                id="task-input"
                rows={3}
                value={form.task}
                onChange={(e) => {
                  setForm({ ...form, task: e.target.value });
                  if (error) setError('');
                }}
                placeholder="Example: Explain Artificial Intelligence"
                aria-invalid={Boolean(error)}
                className={`w-full rounded-xl bg-[#080B18] border px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/50 focus:outline-none focus:ring-2 focus:ring-[#A855F7] transition-colors ${
                  error ? 'border-rose-400/60' : 'border-slate-400/20'
                }`}
              />
              {error && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-rose-400">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{error}</span>
                </p>
              )}
            </div>

            {/* Dropdown Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Input 2: Category */}
              <div className="space-y-1.5">
                <label htmlFor="category-select" className="block text-sm font-medium text-[#F8FAFC]">
                  Category
                </label>
                <select
                  id="category-select"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as PromptCategory })
                  }
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Education">Education</option>
                  <option value="Coding">Coding</option>
                  <option value="Business">Business</option>
                  <option value="Content Writing">Content Writing</option>
                </select>
              </div>

              {/* Input 3: Tone */}
              <div className="space-y-1.5">
                <label htmlFor="tone-select" className="block text-sm font-medium text-[#F8FAFC]">
                  Tone
                </label>
                <select
                  id="tone-select"
                  value={form.tone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      tone: e.target.value as GeneratorFormValues['tone'],
                    })
                  }
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Professional">Professional</option>
                  <option value="Friendly">Friendly</option>
                  <option value="Creative">Creative</option>
                </select>
              </div>

              {/* Input 4: Output Format */}
              <div className="space-y-1.5">
                <label htmlFor="format-select" className="block text-sm font-medium text-[#F8FAFC]">
                  Output Format
                </label>
                <select
                  id="format-select"
                  value={form.outputFormat}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      outputFormat: e.target.value as GeneratorFormValues['outputFormat'],
                    })
                  }
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Paragraph">Paragraph</option>
                  <option value="Bullet Points">Bullet Points</option>
                  <option value="Table">Table</option>
                </select>
              </div>

              {/* Input 5: Target Audience */}
              <div className="space-y-1.5">
                <label htmlFor="audience-select" className="block text-sm font-medium text-[#F8FAFC]">
                  Target Audience
                </label>
                <select
                  id="audience-select"
                  value={form.audience}
                  onChange={(e) =>
                    setForm({ ...form, audience: e.target.value as TargetAudience })
                  }
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="College Student">College Student</option>
                  <option value="Professional">Professional</option>
                  <option value="General Audience">General Audience</option>
                </select>
              </div>

              {/* Input 6: Detail Level */}
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="detail-select" className="block text-sm font-medium text-[#F8FAFC]">
                  Detail Level
                </label>
                <select
                  id="detail-select"
                  value={form.detailLevel}
                  onChange={(e) =>
                    setForm({ ...form, detailLevel: e.target.value as DetailLevel })
                  }
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Short">Short</option>
                  <option value="Medium">Medium</option>
                  <option value="Detailed">Detailed</option>
                </select>
              </div>
            </div>

            {/* Input 7: Include Examples */}
            <label className="flex items-center gap-3 rounded-xl bg-[#151B35]/70 border border-slate-400/15 px-4 py-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.includeExamples}
                onChange={(e) => setForm({ ...form, includeExamples: e.target.checked })}
                className="w-4 h-4 rounded accent-[#7C3AED] focus:ring-2 focus:ring-[#A855F7]"
              />
              <span className="text-sm font-medium text-[#F8FAFC]">
                Include practical examples
              </span>
            </label>

            {/* Input 8: Additional Instructions */}
            <div className="space-y-1.5">
              <label
                htmlFor="additional-instructions"
                className="block text-sm font-medium text-[#F8FAFC]"
              >
                Additional Instructions <span className="text-xs text-[#A5B4D4]">(Optional)</span>
              </label>
              <textarea
                id="additional-instructions"
                rows={2}
                value={form.additionalInstructions}
                onChange={(e) => setForm({ ...form, additionalInstructions: e.target.value })}
                placeholder="Add any specific requirements..."
                className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/50 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
              />
            </div>

            {/* Generate Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] disabled:opacity-70 shadow-lg shadow-[#7C3AED]/30 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Building Prompt...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Prompt</span>
                </>
              )}
            </button>
          </form>

          {/* Output & Quality Analyzer Column */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-[#A855F7]/25 bg-[#151B35] p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[360px] space-y-5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED]/25 to-[#6366F1]/25 border border-[#A855F7]/30 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 text-[#A855F7] animate-spin" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-base font-semibold text-[#F8FAFC]">
                      {LOADING_STEPS[loadingStepIndex]}
                    </p>
                    <p className="text-xs text-[#A5B4D4]">
                      Applying role, audience, constraints, and format rules
                    </p>
                  </div>
                  <div className="w-full max-w-xs h-1.5 rounded-full bg-[#080B18] overflow-hidden">
                    <motion.div
                      initial={{ width: '15%' }}
                      animate={{ width: `${((loadingStepIndex + 1) / LOADING_STEPS.length) * 100}%` }}
                      transition={{ duration: 0.25 }}
                      className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7]"
                    />
                  </div>
                </motion.div>
              ) : generatedPrompt ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <PromptResult
                    promptText={generatedPrompt}
                    onUpdatePrompt={(updated) => setGeneratedPrompt(updated)}
                    onSavePrompt={handleSaveToHistory}
                    onRegenerate={handleRegenerate}
                  />
                  <PromptScore analysis={analysis} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl border border-dashed border-slate-400/20 bg-[#10152A]/60 p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[360px] space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#151B35] border border-slate-400/15 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#A855F7]" />
                  </div>
                  <div className="space-y-1.5 max-w-sm">
                    <h3 className="text-lg font-bold text-[#F8FAFC]">
                      Your Structured Prompt Will Appear Here
                    </h3>
                    <p className="text-sm text-[#A5B4D4] leading-relaxed">
                      Enter a task like <span className="text-[#F8FAFC]">&ldquo;Explain Artificial Intelligence&rdquo;</span>,
                      select your preferences, and click <span className="text-[#C4B5FD] font-medium">Generate Prompt</span>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const demo: GeneratorFormValues = {
                        ...DEFAULT_FORM,
                        task: 'Explain Artificial Intelligence',
                      };
                      setForm(demo);
                      setError('');
                      setGeneratedPrompt(buildStructuredPrompt(demo, 0));
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#C4B5FD] bg-[#151B35] hover:bg-[#1C2447] border border-[#A855F7]/30 transition-colors"
                  >
                    <span>Load Presentation Demo</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
