import { ChevronDown, ChevronUp } from 'lucide-react';

interface ShowMoreButtonProps {
  isDark: boolean;
  label: string;
  onClick: () => void;
  /** When true the chevron points up (collapse action). */
  expanded?: boolean;
}

/** The single "show more / show less" button used by every section. */
export function ShowMoreButton({ isDark, label, onClick, expanded = false }: ShowMoreButtonProps) {
  const Icon = expanded ? ChevronUp : ChevronDown;
  return (
    <div className="flex justify-center mt-8">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={expanded}
        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-mono text-sm border transition-colors ${
          isDark
            ? 'border-white/20 text-neutral-100 hover:border-primary-400/70 hover:text-primary-300'
            : 'border-neutral-400 text-neutral-800 hover:border-primary-600 hover:text-primary-700'
        }`}
      >
        {label} <Icon size={16} />
      </button>
    </div>
  );
}
