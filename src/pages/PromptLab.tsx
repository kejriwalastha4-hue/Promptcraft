import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FlaskConical,
  Copy,
  Check,
  Trash2,
  Bookmark,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import {
  LabFormValues,
  PromptTone,
  OutputFormat,
  GeneratorFormValues,
  SavedPrompt,
} from '../types/prompt';
import { buildLabPrompt } from '../utils/promptBuilder';
import { analyzePrompt } from '../utils/promptAnalyzer';
import { copyTextToClipboard } from '../utils/promptActions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../components/Toast';
import PromptScore from '../components/PromptScore';

const INITIAL_LAB: LabFormValues = {
  role: 'Act as a professional teacher',
  task: 'Explain photosynthesis',
  context: 'The explanation is for a first-year college student.',
  constraints: 'Use simple English and include real-life examples.',
  tone: 'Professional',
  outputFormat: 'Bullet Points',
};

export default function PromptLab() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [savedPrompts, setSavedPrompts] = useLocalStorage<SavedPrompt[]>(
    'promptcraft_history',
    []
  );
  const [lab, setLab] = useState<LabFormValues>(INITIAL_LAB);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const state = location.state as { labPrefill?: LabFormValues } | null;
    if (state?.labPrefill) {
      setLab(state.labPrefill);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const livePrompt = useMemo(() => buildLabPrompt(lab), [lab]);
  const analysis = useMemo(() => analyzePrompt(livePrompt), [livePrompt]);

  const handleCopy = async () => {
    if (!livePrompt.trim()) {
      showToast('Add at least a role or task before copying.', 'warning');
      return;
    }
    const ok = await copyTextToClipboard(livePrompt);
    if (ok) {
      setCopied(true);
      showToast('Prompt copied successfully!', 'success');
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleClear = () => {
    setLab({
      role: '',
      task: '',
      context: '',
      constraints: '',
      tone: 'Professional',
      outputFormat: 'Paragraph',
    });
    showToast('Playground fields cleared.', 'info');
  };

  const handleSave = () => {
    if (!lab.task.trim() && !lab.role.trim()) {
      showToast('Enter a task or role before saving your prompt.', 'warning');
      return;
    }
    const titleBase = lab.task.trim() || lab.role.trim() || 'Prompt Lab Creation';
    const title = titleBase.length > 64 ? `${titleBase.slice(0, 61)}...` : titleBase;

    const entry: SavedPrompt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      category: 'Education',
      prompt: livePrompt,
      score: analysis.score,
      savedAt: new Date().toISOString(),
      source: 'Prompt Lab',
    };

    setSavedPrompts((prev) => [entry, ...prev]);
    showToast('Prompt saved to history.', 'success');
  };

  const handleUseInGenerator = () => {
    const mappedTone: GeneratorFormValues['tone'] =
      lab.tone === 'Friendly' || lab.tone === 'Creative' ? lab.tone : 'Professional';

    const mappedFormat: GeneratorFormValues['outputFormat'] =
      lab.outputFormat === 'Paragraph' ||
      lab.outputFormat === 'Bullet Points' ||
      lab.outputFormat === 'Table'
        ? lab.outputFormat
        : 'Bullet Points';

    const combinedExtra = [
      lab.role.trim() ? `Preferred role: ${lab.role.trim()}` : '',
      lab.context.trim() ? `Context: ${lab.context.trim()}` : '',
      lab.constraints.trim() ? `Constraints: ${lab.constraints.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const generatorPreset: GeneratorFormValues = {
      task: lab.task.trim() || 'Explain the selected topic clearly',
      category: 'Education',
      tone: mappedTone,
      outputFormat: mappedFormat,
      audience: 'College Student',
      detailLevel: 'Detailed',
      includeExamples: true,
      additionalInstructions: combinedExtra,
    };

    navigate('/#generator', { state: { generatorPreset } });
  };

  const handleGenerateRefresh = () => {
    if (!lab.task.trim()) {
      showToast('Please enter a task in "What should AI do?" to build your prompt.', 'warning');
      return;
    }
    showToast('Prompt preview updated with all components!', 'success');
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <FlaskConical className="w-4 h-4" />
            <span>Interactive Sandbox</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
            Prompt Engineering Playground
          </h1>
          <p className="text-base text-[#A5B4D4]">
            Build a powerful prompt step by step. Watch the live preview and quality score update
            as you edit each component.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Controls */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-400/15 bg-[#10152A] p-5 sm:p-7 space-y-5">
            {/* Role */}
            <div className="space-y-1.5">
              <label htmlFor="lab-role" className="block text-sm font-semibold text-[#F8FAFC]">
                Role <span className="text-xs font-normal text-[#A5B4D4]">— What role should AI take?</span>
              </label>
              <input
                id="lab-role"
                type="text"
                value={lab.role}
                onChange={(e) => setLab({ ...lab, role: e.target.value })}
                placeholder="Act as a professional teacher"
                className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/50 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
              />
            </div>

            {/* Task */}
            <div className="space-y-1.5">
              <label htmlFor="lab-task" className="block text-sm font-semibold text-[#F8FAFC]">
                Task <span className="text-xs font-normal text-[#A5B4D4]">— What should AI do?</span>
              </label>
              <textarea
                id="lab-task"
                rows={2}
                value={lab.task}
                onChange={(e) => setLab({ ...lab, task: e.target.value })}
                placeholder="Explain photosynthesis"
                className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/50 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
              />
            </div>

            {/* Context */}
            <div className="space-y-1.5">
              <label htmlFor="lab-context" className="block text-sm font-semibold text-[#F8FAFC]">
                Context <span className="text-xs font-normal text-[#A5B4D4]">— What background information should AI know?</span>
              </label>
              <textarea
                id="lab-context"
                rows={2}
                value={lab.context}
                onChange={(e) => setLab({ ...lab, context: e.target.value })}
                placeholder="The explanation is for a first-year college student."
                className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/50 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
              />
            </div>

            {/* Constraints */}
            <div className="space-y-1.5">
              <label htmlFor="lab-constraints" className="block text-sm font-semibold text-[#F8FAFC]">
                Constraints <span className="text-xs font-normal text-[#A5B4D4]">— What should AI include or avoid?</span>
              </label>
              <textarea
                id="lab-constraints"
                rows={2}
                value={lab.constraints}
                onChange={(e) => setLab({ ...lab, constraints: e.target.value })}
                placeholder="Use simple English and include real-life examples."
                className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/50 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
              />
            </div>

            {/* Tone & Output Format */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="lab-tone" className="block text-sm font-semibold text-[#F8FAFC]">
                  Tone
                </label>
                <select
                  id="lab-tone"
                  value={lab.tone}
                  onChange={(e) => setLab({ ...lab, tone: e.target.value as PromptTone })}
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Professional">Professional</option>
                  <option value="Friendly">Friendly</option>
                  <option value="Creative">Creative</option>
                  <option value="Academic">Academic</option>
                  <option value="Casual">Casual</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="lab-format" className="block text-sm font-semibold text-[#F8FAFC]">
                  Output Format
                </label>
                <select
                  id="lab-format"
                  value={lab.outputFormat}
                  onChange={(e) =>
                    setLab({ ...lab, outputFormat: e.target.value as OutputFormat })
                  }
                  className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                >
                  <option value="Paragraph">Paragraph</option>
                  <option value="Bullet Points">Bullet Points</option>
                  <option value="Table">Table</option>
                  <option value="Step-by-Step">Step-by-Step</option>
                  <option value="Question and Answer">Question and Answer</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerateRefresh}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] shadow-lg shadow-[#7C3AED]/25 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Prompt</span>
            </button>
          </div>

          {/* Right Live Preview & Quality Score */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-[#A855F7]/25 bg-[#151B35] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#F8FAFC]">Live Prompt Preview</h2>
                  <p className="text-xs text-[#A5B4D4]">Updates automatically as you type</p>
                </div>
                <span className="text-xs font-medium text-[#C4B5FD]">Live Sync</span>
              </div>

              <div className="rounded-xl bg-[#080B18]/85 border border-slate-400/15 p-4 sm:p-5 min-h-[210px]">
                {livePrompt ? (
                  <pre className="whitespace-pre-wrap font-sans text-sm sm:text-[15px] leading-relaxed text-[#F8FAFC]">
                    {livePrompt}
                  </pre>
                ) : (
                  <p className="text-sm text-[#A5B4D4]/70">
                    Start filling in Role, Task, Context, and Constraints to assemble your prompt.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] whitespace-nowrap shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 whitespace-nowrap shrink-0"
                >
                  <Bookmark className="w-3.5 h-3.5 text-[#A855F7]" />
                  <span>Save Prompt</span>
                </button>

                <button
                  type="button"
                  onClick={handleUseInGenerator}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 whitespace-nowrap shrink-0"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" />
                  <span>Use in Generator</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-300 bg-[#10152A] hover:bg-rose-500/10 border border-rose-400/20 whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            <PromptScore analysis={analysis} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
