import { RotateCcw } from 'lucide-react';
import { brideShortName, groomShortName } from '../config/wedding';
import { cn } from '../lib/cn';
import { Monogram } from './decor/primitives';

/** Slim fixed header that slides in once the invitation has been opened. */
export function SiteHeader({ visible, onReplay }: { visible: boolean; onReplay: () => void }) {
  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-out',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0',
      )}
    >
      <div className="border-b border-gold/25 bg-ivory/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#home"
            className="group flex min-w-0 items-center gap-3"
            aria-label={`${brideShortName} and ${groomShortName} — back to top`}
          >
            <Monogram className="h-10 w-10 text-[0.95rem] transition-transform duration-500 group-hover:-rotate-6" />
            <span className="truncate font-display text-xl font-semibold tracking-[0.06em] text-burgundy">
              {brideShortName}{' '}
              <span className="font-normal italic text-gold-ink">&amp;</span> {groomShortName}
            </span>
          </a>

          <button
            type="button"
            onClick={onReplay}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/60 bg-cream/70 px-3.5 py-2 font-label text-[0.6rem] font-medium uppercase tracking-[0.24em] text-burgundy transition-colors duration-300 hover:border-burgundy hover:bg-burgundy hover:text-cream sm:px-4 sm:text-[0.64rem]"
          >
            <RotateCcw
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-rotate-180"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            Replay
          </button>
        </div>
      </div>
    </header>
  );
}
