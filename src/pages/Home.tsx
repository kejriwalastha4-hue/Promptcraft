import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  WandSparkles,
  ChartNoAxesColumnIncreasing,
  Layers,
  FlaskConical,
  BookOpen,
  Copy,
} from 'lucide-react';
import Hero from '../components/Hero';
import PromptGenerator from '../components/PromptGenerator';
import PromptComparison from '../components/PromptComparison';
import FeatureCard from '../components/FeatureCard';
import { GeneratorFormValues } from '../types/prompt';
import { PROMPT_COMPONENTS, COMPLETE_EXAMPLE_PROMPT } from '../data/promptExamples';
import { copyTextToClipboard } from '../utils/promptActions';
import { useToast } from '../components/Toast';

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [preset, setPreset] = useState<GeneratorFormValues | null>(null);

  useEffect(() => {
    const state = location.state as { generatorPreset?: GeneratorFormValues } | null;
    if (state?.generatorPreset) {
      setPreset(state.generatorPreset);
      window.setTimeout(() => {
        document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [location.hash]);

  const handleTryItYourself = useCallback((nextPreset: GeneratorFormValues) => {
    setPreset(nextPreset);
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('Loaded example into Prompt Generator.', 'info');
  }, [showToast]);

  const scrollToGenerator = () => {
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToAnalyzer = () => {
    const analyzer = document.getElementById('quality-analyzer');
    if (analyzer) {
      analyzer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Generate a prompt to view its Prompt Quality Score.', 'info');
    }
  };

  const handleCopyExample = async () => {
    const ok = await copyTextToClipboard(COMPLETE_EXAMPLE_PROMPT);
    if (ok) {
      showToast('Prompt copied successfully!', 'success');
    }
  };

  return (
    <div>
      <Hero />

      <PromptGenerator
        externalPreset={preset}
        onPresetConsumed={() => setPreset(null)}
      />

      <PromptComparison onTryItYourself={handleTryItYourself} />

      {/* Features Section */}
      <section className="py-16 sm:py-20 border-t border-slate-400/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              Everything You Need to Master Prompts
            </h2>
            <p className="text-base text-[#A5B4D4]">
              Explore interactive tools designed to turn vague requests into clear, reliable AI
              instructions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <FeatureCard
              icon={WandSparkles}
              title="Smart Prompt Generator"
              description="Transform simple ideas into structured prompts."
              buttonLabel="Create Prompt"
              onAction={scrollToGenerator}
            />
            <FeatureCard
              icon={ChartNoAxesColumnIncreasing}
              title="Prompt Quality Analyzer"
              description="Check prompt completeness and discover improvements."
              buttonLabel="Analyze Prompt"
              onAction={scrollToAnalyzer}
            />
            <FeatureCard
              icon={Layers}
              title="Prompt Templates"
              description="Explore ready-to-use prompts for different tasks."
              buttonLabel="Explore Templates"
              onAction={() => {
                navigate('/templates');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <FeatureCard
              icon={FlaskConical}
              title="Prompt Lab"
              description="Experiment with roles, context, constraints, and output formats."
              buttonLabel="Open Prompt Lab"
              onAction={() => {
                navigate('/lab');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 border-t border-slate-400/10 bg-[#10152A]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              How PromptCraft Works
            </h2>
            <p className="text-base text-[#A5B4D4]">
              Go from a rough idea to a well-structured prompt in three straightforward steps.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-7 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#7C3AED]/40 via-[#A855F7]/60 to-[#6366F1]/40"
            />

            {[
              {
                step: '1',
                title: 'Describe Your Idea',
                description: 'Enter a simple task or instruction.',
              },
              {
                step: '2',
                title: 'Add Structure',
                description: 'Choose role, context, tone, and output format.',
              },
              {
                step: '3',
                title: 'Generate Your Prompt',
                description: 'Get a detailed, organized prompt ready to copy.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center text-center space-y-4"
              >
                <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6366F1] text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-[#7C3AED]/30 ring-4 ring-[#080B18] tabular-nums">
                  {item.step}
                </div>
                <div className="rounded-2xl border border-slate-400/15 bg-[#151B35] p-6 w-full space-y-2">
                  <h3 className="text-lg font-bold text-[#F8FAFC]">{item.title}</h3>
                  <p className="text-sm text-[#A5B4D4] leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Prompt Engineering Section */}
      <section className="py-16 sm:py-20 border-t border-slate-400/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Core Framework</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              What Is Prompt Engineering?
            </h2>
            <p className="text-base text-[#A5B4D4] leading-relaxed">
              Prompt Engineering is the process of designing clear and structured instructions to
              help AI systems understand what you want and how you want the response.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROMPT_COMPONENTS.map((comp) => (
              <div
                key={comp.id}
                className={`rounded-2xl border ${comp.borderClass} bg-[#151B35] p-5 flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-2">
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${comp.colorClass} ${comp.accentTextClass}`}
                  >
                    {comp.name}
                  </span>
                  <p className="text-sm text-[#F8FAFC] leading-relaxed">{comp.description}</p>
                </div>
                <div className="rounded-xl bg-[#080B18]/80 border border-slate-400/10 p-3">
                  <p className="text-xs text-[#A5B4D4] font-mono leading-relaxed">
                    &ldquo;{comp.example}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Complete Example Prompt */}
          <div className="mt-8 rounded-2xl border border-[#A855F7]/25 bg-[#10152A] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                Complete Example Prompt (All 5 Components Combined)
              </p>
              <p className="text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
                &ldquo;{COMPLETE_EXAMPLE_PROMPT}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyExample}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] whitespace-nowrap shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Example</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
