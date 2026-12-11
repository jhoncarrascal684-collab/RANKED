import { Gem } from 'lucide-react';

interface RankedLogoProps {
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export function RankedLogo({ onClick, size = 'md' }: RankedLogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconSize} inline-flex items-center justify-center rounded-md bg-rose-600 text-white shadow-[0_0_20px_rgba(225,29,72,0.45)]`}
        aria-hidden="true"
      >
        <Gem className="h-4 w-4 stroke-[2.2]" />
      </span>
      <span
        className={`${textSize} font-display font-bold tracking-[0.14em] text-zinc-100 uppercase`}
      >
        RANKED
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 cursor-pointer"
        aria-label="Ir al inicio de RANKED"
      >
        {content}
      </button>
    );
  }

  return content;
}
