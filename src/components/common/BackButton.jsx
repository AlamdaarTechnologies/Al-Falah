import { ArrowLeft } from 'lucide-react';
import { goBack } from '../../router';

/**
 * The one back arrow used on every product screen (listing, description,
 * sub-description, services, plumbing category). It always walks up the
 * navigation hierarchy via the router, never "whatever was opened last".
 *
 * With no label it renders as a round arrow button; with a label, as a pill.
 */
export default function BackButton({ label = 'Back', className = '' }) {
  const shape = label ? 'pl-3 pr-4 py-2' : 'w-10 px-0';

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label={label || 'Back'}
      className={`group inline-flex items-center justify-center gap-2 min-h-[40px] rounded-full bg-white text-navy-900 border border-slate-200 shadow-sm font-semibold text-sm transition-all duration-200 hover:border-teal-600/60 hover:text-teal-700 hover:shadow-md active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafafa] ${shape} ${className}`}
    >
      <ArrowLeft
        aria-hidden="true"
        size={18}
        strokeWidth={2.4}
        className="shrink-0 transition-transform duration-200 motion-safe:group-hover:-translate-x-0.5"
      />
      {label && <span>{label}</span>}
    </button>
  );
}
