import { brideShortName, groomShortName } from '../config/wedding';
import { Monogram } from './decor/primitives';

export function SiteFooter() {
  return (
    <footer className="relative border-t border-gold/25 bg-ivory py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <p className="flex items-center gap-2.5 font-display text-base text-charcoal/70">
          <Monogram className="h-8 w-8 text-[0.72rem]" />
          <span>
            {brideShortName} <span className="italic text-gold-ink">&amp;</span>{' '}
            {groomShortName}
          </span>
        </p>
        <p className="font-bengali text-sm text-gold-ink">শুভ বিবাহ · With love, always</p>
      </div>
    </footer>
  );
}
