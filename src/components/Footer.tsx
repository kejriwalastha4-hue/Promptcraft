import { useLocation, useNavigate } from 'react-router-dom';
import { WandSparkles } from 'lucide-react';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goHomeSection = (id?: string) => {
    if (location.pathname !== '/') {
      navigate(id ? `/#${id}` : '/');
      window.setTimeout(() => {
        if (id) {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 120);
    } else if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goRoute = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-400/15 bg-[#080B18] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-slate-400/15">
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#6366F1]">
                <WandSparkles className="w-4 h-4 text-white" />
              </span>
              <span className="text-lg font-bold tracking-tight text-[#F8FAFC]">PromptCraft</span>
            </div>
            <p className="text-sm font-medium text-[#A855F7]">
              Better Instructions. Better AI Results.
            </p>
            <p className="text-sm text-[#A5B4D4]">
              Created by students for Prompt Engineering Presentation
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => goHomeSection('hero')}
              className="text-sm text-[#A5B4D4] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => goHomeSection('generator')}
              className="text-sm text-[#A5B4D4] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              Prompt Generator
            </button>
            <button
              type="button"
              onClick={() => goRoute('/lab')}
              className="text-sm text-[#A5B4D4] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              Prompt Lab
            </button>
            <button
              type="button"
              onClick={() => goRoute('/templates')}
              className="text-sm text-[#A5B4D4] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              Templates
            </button>
            <button
              type="button"
              onClick={() => goRoute('/about')}
              className="text-sm text-[#A5B4D4] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#A5B4D4]/80">
          <p className="leading-relaxed max-w-2xl">
            PromptCraft is a frontend educational demonstration. It uses JavaScript templates and
            heuristic prompt analysis. It does not connect to a live AI model.
          </p>
          <p className="whitespace-nowrap shrink-0">© {new Date().getFullYear()} PromptCraft</p>
        </div>
      </div>
    </footer>
  );
}
