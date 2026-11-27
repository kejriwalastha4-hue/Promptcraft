import { useState } from 'react';
import {
  GraduationCap,
  Code2,
  FileText,
  Briefcase,
  Presentation,
  Copy,
  Check,
  Sliders,
} from 'lucide-react';
import { PromptTemplateItem } from '../types/prompt';
import { copyTextToClipboard } from '../utils/promptActions';
import { useToast } from './Toast';

const ICON_MAP = {
  GraduationCap,
  Code2,
  FileText,
  Briefcase,
  Presentation,
};

interface PromptTemplateCardProps {
  template: PromptTemplateItem;
  onCustomize: (template: PromptTemplateItem) => void;
}

export default function PromptTemplateCard({
  template,
  onCustomize,
}: PromptTemplateCardProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const Icon = ICON_MAP[template.iconName];

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(template.promptPreview);
    if (ok) {
      setCopied(true);
      showToast('Prompt copied successfully!', 'success');
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className="rounded-2xl border border-slate-400/15 bg-[#151B35] p-6 flex flex-col justify-between space-y-5 hover:border-[#A855F7]/35 transition-colors">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#6366F1]/20 border border-[#A855F7]/25 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-[#A855F7]" />
          </div>
          <span className="text-xs font-medium text-[#A5B4D4]">{template.category}</span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-[#F8FAFC]">{template.title}</h3>
          <p className="text-sm text-[#A5B4D4] leading-relaxed">{template.description}</p>
        </div>

        <div className="rounded-xl bg-[#080B18]/80 border border-slate-400/15 p-3.5">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#E2E8F0] font-mono">
            &ldquo;{template.promptPreview}&rdquo;
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleCopy}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
        </button>

        <button
          type="button"
          onClick={() => onCustomize(template)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          <Sliders className="w-3.5 h-3.5 text-[#A855F7]" />
          <span>Customize</span>
        </button>
      </div>
    </article>
  );
}
