import { siteConfig } from '../config/siteConfig';

interface WordmarkProps {
  variant?: 'dark' | 'light';
  onClick?: () => void;
}

export function Wordmark({ variant = 'dark', onClick }: WordmarkProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B1F3A]';

  return (
    <a
      href="/"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6FE0] ${textColor}`}
    >
      <span
        aria-hidden="true"
        className="inline-block w-3.5 h-3.5 rounded-[2px] bg-[#1F6FE0] shrink-0"
      />
      <span>{siteConfig.brand.name}</span>
    </a>
  );
}
