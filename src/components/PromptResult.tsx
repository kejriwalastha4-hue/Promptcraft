import { useState, useEffect } from 'react';
import {
  Copy,
  Bookmark,
  Download,
  Pencil,
  RotateCw,
  Check,
  X,
  Sparkles,
} from 'lucide-react';
import { copyTextToClipboard, downloadPromptAsTxt } from '../utils/promptActions';
import { useToast } from './Toast';

interface PromptResultProps {
  promptText: string;
  onUpdatePrompt: (newText: string) => void;
  onSavePrompt: () => void;
  onRegenerate: () => void;
}

export default function PromptResult({
  promptText,
  onUpdatePrompt,
  onSavePrompt,
  onRegenerate,
}: PromptResultProps) {
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(promptText);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraftText(promptText);
    setIsEditing(false);
  }, [promptText]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(promptText);
    if (ok) {
      setCopied(true);
      showToast('Prompt copied successfully!', 'success');
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      showToast('Unable to copy automatically. Please select and copy manually.', 'warning');
    }
  };

  const handleDownload = () => {
    downloadPromptAsTxt(promptText, 'promptcraft-generated-prompt.txt');
    showToast('Downloaded promptcraft-generated-prompt.txt', 'info');
  };

  const handleSaveEdit = () => {
    const trimmed = draftText.trim();
    if (trimmed.length < 3) {
      showToast('Prompt must be at least 3 characters long.', 'warning');
      return;
    }
    onUpdatePrompt(trimmed);
    setIsEditing(false);
    showToast('Prompt changes saved.', 'success');
  };

  return (
    <div className="rounded-2xl border border-[#A855F7]/25 bg-[#151B35] p-5 sm:p-6 space-y-5 shadow-xl shadow-black/30">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#7C3AED]/20 border border-[#A855F7]/30">
            <Sparkles className="w-4 h-4 text-[#A855F7]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#F8FAFC]">Your Improved Prompt</h3>
            <span className="text-xs font-medium text-[#C4B5FD]">Structured Prompt</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#A5B4D4] hover:text-white bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Regenerate</span>
        </button>
      </div>

      {/* Prompt Body or Edit Textarea */}
      {isEditing ? (
        <div className="space-y-3">
          <label htmlFor="edit-generated-prompt" className="sr-only">
            Edit generated prompt
          </label>
          <textarea
            id="edit-generated-prompt"
            rows={9}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="w-full rounded-xl bg-[#080B18] border border-[#A855F7]/40 px-4 py-3.5 text-sm leading-relaxed text-[#F8FAFC] font-mono focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSaveEdit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] transition-all whitespace-nowrap shrink-0"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftText(promptText);
                setIsEditing(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-[#A5B4D4] hover:text-white bg-[#10152A] border border-slate-400/15 transition-colors whitespace-nowrap shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-[#080B18]/85 border border-slate-400/15 p-4 sm:p-5">
          <pre className="whitespace-pre-wrap font-sans text-sm sm:text-[15px] leading-relaxed text-[#F8FAFC]">
            {promptText}
          </pre>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6366F1] shadow-md shadow-[#7C3AED]/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
        </button>

        <button
          type="button"
          onClick={onSavePrompt}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          <Bookmark className="w-3.5 h-3.5 text-[#A855F7]" />
          <span>Save Prompt</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          <Download className="w-3.5 h-3.5 text-sky-400" />
          <span>Download TXT</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDraftText(promptText);
            setIsEditing((prev) => !prev);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#10152A] hover:bg-[#1C2447] border border-slate-400/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          <Pencil className="w-3.5 h-3.5 text-[#A5B4D4]" />
          <span>Edit Prompt</span>
        </button>
      </div>
    </div>
  );
}
