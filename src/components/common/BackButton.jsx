import { ArrowLeft } from 'lucide-react';
import { goBack } from '../../router';

/**
 * The one back arrow used on every product screen (listing, description,
 * sub-description, services, plumbing category). It always walks up the
 * navigation hierarchy via the router, never "whatever was opened last".
 */
export default function BackButton({ label = 'Back', className = '' }) {
  return (
    <button
      type="button"
      onClick={goBack}
      aria-label={label}
      className={`inline-flex items-center gap-2 min-h-[40px] pl-3 pr-4 py-2 rounded-full bg-white text-navy-900 border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] font-semibold text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${className}`}
    >
      <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.4} className="shrink-0" />
      <span>{label}</span>
    </button>
  );
}
