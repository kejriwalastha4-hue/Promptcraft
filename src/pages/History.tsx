import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  History as HistoryIcon,
  Search,
  Copy,
  Pencil,
  Trash2,
  Download,
  Check,
  X,
  WandSparkles,
} from 'lucide-react';
import { SavedPrompt, PromptCategory } from '../types/prompt';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyTextToClipboard, downloadPromptAsTxt } from '../utils/promptActions';
import { analyzePrompt } from '../utils/promptAnalyzer';
import { useToast } from '../components/Toast';

type HistoryFilter = 'All Prompts' | PromptCategory;

const HISTORY_FILTERS: HistoryFilter[] = [
  'All Prompts',
  'Education',
  'Coding',
  'Business',
  'Content Writing',
];

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function History() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [savedPrompts, setSavedPrompts] = useLocalStorage<SavedPrompt[]>(
    'promptcraft_history',
    []
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<HistoryFilter>('All Prompts');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPrompt, setEditPrompt] = useState('');

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return savedPrompts.filter((item) => {
      const matchesFilter =
        selectedFilter === 'All Prompts' || item.category === selectedFilter;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [savedPrompts, searchQuery, selectedFilter]);

  const handleCopy = async (prompt: string) => {
    const ok = await copyTextToClipboard(prompt);
    if (ok) {
      showToast('Prompt copied successfully!', 'success');
    }
  };

  const handleDownload = (item: SavedPrompt) => {
    const safeName = item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    downloadPromptAsTxt(
      item.prompt,
      safeName ? `promptcraft-${safeName}.txt` : 'promptcraft-generated-prompt.txt'
    );
    showToast('Prompt downloaded as TXT.', 'info');
  };

  const handleDelete = (id: string) => {
    setSavedPrompts((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
    showToast('Prompt removed from history.', 'info');
  };

  const startEditing = (item: SavedPrompt) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditPrompt(item.prompt);
  };

  const saveEdit = (id: string) => {
    const trimmedPrompt = editPrompt.trim();
    const trimmedTitle = editTitle.trim();
    if (trimmedPrompt.length < 3) {
      showToast('Prompt must be at least 3 characters long.', 'warning');
      return;
    }

    const updatedAnalysis = analyzePrompt(trimmedPrompt);
    setSavedPrompts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: trimmedTitle || item.title,
              prompt: trimmedPrompt,
              score: updatedAnalysis.score,
            }
          : item
      )
    );
    setEditingId(null);
    showToast('Saved prompt updated.', 'success');
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <HistoryIcon className="w-4 h-4" />
            <span>Saved Library</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] [text-wrap:balance]">
            Prompt History
          </h1>
          <p className="text-base text-[#A5B4D4]">
            Review, edit, copy, and download prompts saved in your browser.
          </p>
        </div>

        {/* Empty State (no saved prompts at all) */}
        {savedPrompts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-400/20 bg-[#10152A]/60 p-12 sm:p-16 text-center space-y-5 max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#151B35] border border-slate-400/15 flex items-center justify-center mx-auto">
              <WandSparkles className="w-6 h-6 text-[#A855F7]" />
            </div>
            <p className="text-base sm:text-lg font-medium text-[#F8FAFC]">
              No saved prompts yet. Create your first prompt and save it here.
            </p>
            <button
              type="button"
              onClick={() => navigate('/#generator')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] shadow-lg shadow-[#7C3AED]/25"
            >
              <WandSparkles className="w-4 h-4" />
              <span>Create a Prompt</span>
            </button>
          </div>
        ) : (
          <>
            {/* Search & Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#A5B4D4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search saved prompts..."
                  aria-label="Search saved prompts"
                  className="w-full rounded-xl bg-[#10152A] border border-slate-400/20 pl-10 pr-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A5B4D4]/60 focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter saved prompts by category"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#10152A] border border-slate-400/15"
              >
                {HISTORY_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={selectedFilter === filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedFilter === filter
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white shadow'
                        : 'text-[#A5B4D4] hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {filteredPrompts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-400/20 bg-[#10152A]/60 p-10 text-center space-y-3">
                <p className="text-base font-semibold text-[#F8FAFC]">
                  No prompts match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedFilter('All Prompts');
                  }}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1]"
                >
                  Show All Prompts
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPrompts.map((item) => {
                  const isEditing = editingId === item.id;
                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-slate-400/15 bg-[#151B35] p-6 flex flex-col justify-between space-y-4"
                    >
                      {isEditing ? (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label
                              htmlFor={`edit-title-${item.id}`}
                              className="text-xs font-medium text-[#A5B4D4]"
                            >
                              Title
                            </label>
                            <input
                              id={`edit-title-${item.id}`}
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="w-full rounded-xl bg-[#080B18] border border-slate-400/20 px-3.5 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor={`edit-body-${item.id}`}
                              className="text-xs font-medium text-[#A5B4D4]"
                            >
                              Prompt Content
                            </label>
                            <textarea
                              id={`edit-body-${item.id}`}
                              rows={6}
                              value={editPrompt}
                              onChange={(e) => setEditPrompt(e.target.value)}
                              className="w-full rounded-xl bg-[#080B18] border border-[#A855F7]/40 px-3.5 py-2.5 text-sm text-[#F8FAFC] font-mono focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                            />
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => saveEdit(item.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1]"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Save Changes</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-[#A5B4D4] bg-[#10152A] border border-slate-400/15"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Cancel</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="space-y-3">
                            <div className="space-y-1">
                              <h2 className="text-lg font-bold text-[#F8FAFC] line-clamp-1">
                                {item.title}
                              </h2>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A5B4D4] tabular-nums">
                                <span className="text-[#C4B5FD] font-medium">{item.category}</span>
                                <span aria-hidden="true">·</span>
                                <span>{formatDate(item.savedAt)}</span>
                                <span aria-hidden="true">·</span>
                                <span>Score: {item.score}/100</span>
                              </div>
                            </div>

                            <div className="rounded-xl bg-[#080B18]/80 border border-slate-400/10 p-4">
                              <p className="text-sm text-[#E2E8F0] leading-relaxed line-clamp-4 whitespace-pre-wrap">
                                {item.prompt}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleCopy(item.prompt)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] whitespace-nowrap shrink-0"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => startEditing(item)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 whitespace-nowrap shrink-0"
                            >
                              <Pencil className="w-3.5 h-3.5 text-[#A5B4D4]" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDownload(item)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 whitespace-nowrap shrink-0"
                            >
                              <Download className="w-3.5 h-3.5 text-sky-400" />
                              <span>Download</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-300 bg-[#10152A] hover:bg-rose-500/10 border border-rose-400/20 whitespace-nowrap shrink-0 ml-auto"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
