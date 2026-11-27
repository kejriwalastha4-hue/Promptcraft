import { useNavigate } from 'react-router-dom';
import { BookOpen, Copy, WandSparkles, FlaskConical, Layers } from 'lucide-react';
import { PROMPT_COMPONENTS, COMPLETE_EXAMPLE_PROMPT } from '../data/promptExamples';
import { copyTextToClipboard } from '../utils/promptActions';
import { useToast } from '../components/Toast';

export default function About() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleCopyExample = async () => {
    const ok = await copyTextToClipboard(COMPLETE_EXAMPLE_PROMPT);
    if (ok) {
      showToast('Prompt copied successfully!', 'success');
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro */}
        <section className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <BookOpen className="w-4 h-4" />
            <span>Educational Guide</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
            What Is Prompt Engineering?
          </h1>
          <p className="text-base sm:text-lg text-[#A5B4D4] leading-relaxed">
            Prompt Engineering is the process of designing clear and structured instructions to
            help AI systems understand what you want and how you want the response.
          </p>
        </section>

        {/* Five Key Components */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-[#F8FAFC]">
              The Five Building Blocks of a Great Prompt
            </h2>
            <p className="text-sm text-[#A5B4D4]">
              Combining these five elements dramatically reduces vague or generic AI outputs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROMPT_COMPONENTS.map((comp) => (
              <div
                key={comp.id}
                className={`rounded-2xl border ${comp.borderClass} bg-[#151B35] p-5 flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-2.5">
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${comp.colorClass} ${comp.accentTextClass}`}
                  >
                    {comp.name}
                  </span>
                  <p className="text-sm text-[#F8FAFC] leading-relaxed">{comp.description}</p>
                </div>

                <div className="rounded-xl bg-[#080B18]/85 border border-slate-400/15 p-3.5 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A5B4D4]">
                    Example
                  </p>
                  <p className="text-xs font-mono text-[#E2E8F0] leading-relaxed">
                    &ldquo;{comp.example}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Complete Example Prompt */}
          <div className="rounded-2xl border border-[#A855F7]/25 bg-[#10152A] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                Complete Combined Prompt Example
              </p>
              <p className="text-base text-[#F8FAFC] leading-relaxed">
                &ldquo;{COMPLETE_EXAMPLE_PROMPT}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyExample}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] whitespace-nowrap shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Example</span>
            </button>
          </div>
        </section>

        {/* Classroom Presentation Guide */}
        <section className="rounded-2xl border border-slate-400/15 bg-[#151B35] p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-[#F8FAFC]">
              About This Presentation Project
            </h2>
            <p className="text-sm text-[#A5B4D4] leading-relaxed max-w-3xl">
              PromptCraft was built for a live college presentation on Prompt Engineering. It runs
              100% locally in the browser using deterministic JavaScript prompt templates, heuristic
              quality scoring, and LocalStorage persistence—requiring zero external AI API keys.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/#generator')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1]"
            >
              <WandSparkles className="w-4 h-4" />
              <span>Open Prompt Generator</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigate('/lab');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-[#10152A] border border-slate-400/20 hover:bg-[#1C2447]"
            >
              <FlaskConical className="w-4 h-4 text-[#A855F7]" />
              <span>Open Prompt Lab</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigate('/templates');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-[#10152A] border border-slate-400/20 hover:bg-[#1C2447]"
            >
              <Layers className="w-4 h-4 text-sky-400" />
              <span>Browse Templates</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
