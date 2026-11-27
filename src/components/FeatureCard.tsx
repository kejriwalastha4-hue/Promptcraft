import { LucideIcon, ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonLabel: string;
  onAction: () => void;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  buttonLabel,
  onAction,
}: FeatureCardProps) {
  return (
    <div className="rounded-2xl border border-slate-400/15 bg-[#151B35] p-6 flex flex-col justify-between space-y-6 hover:border-[#A855F7]/35 transition-colors">
      <div className="space-y-4">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#6366F1]/20 border border-[#A855F7]/25 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#A855F7]" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[#F8FAFC]">{title}</h3>
          <p className="text-sm text-[#A5B4D4] leading-relaxed">{description}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onAction}
        className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
      >
        <span>{buttonLabel}</span>
        <ArrowRight className="w-4 h-4 text-[#A855F7]" />
      </button>
    </div>
  );
}
