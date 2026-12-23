import React, { useEffect, useState } from 'react';
import { APP_LINKS } from '../config/appLinks';
import { ThemeWaveToggle } from './ThemeWaveToggle';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'top-3 px-4' : 'top-0 px-0'
      }`}
    >
      <header
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'w-[min(960px,100%)] rounded-2xl border border-line bg-paper/85 px-5 py-2.5 text-ink shadow-[0_20px_50px_-15px_rgba(0,0,0,0.18)] backdrop-blur-md'
            : 'w-[min(1180px,100%-40px)] border border-transparent bg-transparent py-[18px] text-ink'
        }`}
      >
        <a
          href="#smooth-content"
          className="inline-flex items-center gap-2.5 font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-ink no-underline"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width="26"
            height="26"
            aria-hidden="true"
            className="rounded-[6px] border border-line"
          >
            <rect width="64" height="64" rx="14" fill="#000000" />
            <g transform="translate(32,32)">
              <path
                d="M-22 -18H2M-4 0H22M-22 18H2"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <g fill="#FFFFFF">
                <circle cx="19" cy="-18" r="6" />
                <circle cx="-20" cy="0" r="6" />
                <circle cx="19" cy="18" r="6" />
              </g>
            </g>
          </svg>
          Matrix
        </a>

        <div className="flex items-center gap-4 min-[801px]:gap-5">
          <ThemeWaveToggle />
          <a
            href={APP_LINKS.login}
            className="text-base font-semibold text-gray no-underline transition-colors hover:text-ink"
          >
            Sign in
          </a>
          <a
            href={APP_LINKS.signup}
            className={`inline-block rounded-md border-2 border-ink bg-ink font-sans text-base font-semibold text-paper no-underline transition-all hover:opacity-85 ${
              scrolled ? 'px-4 py-1.5' : 'px-[22px] py-[11px]'
            }`}
          >
            Start free
          </a>
        </div>
      </header>
    </div>
  );
};
