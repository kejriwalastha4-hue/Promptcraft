import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Layers } from 'lucide-react';
import { PROMPT_TEMPLATES } from '../data/promptTemplates';
import { PromptTemplateItem } from '../types/prompt';
import PromptTemplateCard from '../components/PromptTemplateCard';

type FilterCategory = 'All' | 'Education' | 'Coding' | 'Business' | 'Writing';

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Education',
  'Coding',
  'Business',
  'Writing',
];

export default function Templates() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROMPT_TEMPLATES.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.promptPreview.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleCustomize = (template: PromptTemplateItem) => {
    navigate('/lab', { state: { labPrefill: template.labPrefill } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <Layers className="w-4 h-4" />
            <span>Template Library</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
            Ready-to-Use Prompt Templates
          </h1>
          <p className="text-base text-[#A5B4D4]">
            Start with a proven prompt structure. Copy immediately or customize in the Prompt Lab.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#A5B4D4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates by keyword or topic..."
              aria-label="Search prompt templates"
              className="w-full rounded-xl bg-[#10152A] border border-slate-400/20 pl-10 pr-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/60 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter templates by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#10152A] border border-slate-400/15"
          >
            {FILTER_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white shadow'
                    : 'text-[#A5B4D4] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <PromptTemplateCard
                key={template.id}
                template={template}
                onCustomize={handleCustomize}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-400/20 bg-[#10152A]/60 p-12 text-center space-y-4">
            <p className="text-base font-semibold text-[#F8FAFC]">
              No templates match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#A5B4D4]">
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
