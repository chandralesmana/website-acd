'use client';

import { useRef, type ReactNode } from 'react';

export function MobileNavigation({ children }: { children: ReactNode }) {
  const toggle = useRef<HTMLElement>(null);

  return (
    <details
      className="group lg:hidden"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false;
          toggle.current?.focus();
        }
      }}
    >
      <summary
        ref={toggle}
        className="action cursor-pointer list-none border-[var(--muted)] hover:bg-[var(--tint)] [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4">
          <path d="M4 6h16M4 12h16M4 18h16" className="group-open:hidden" />
          <path d="m6 6 12 12M18 6 6 18" className="hidden group-open:block" />
        </svg>
        Menu
      </summary>
      <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-[var(--line)] bg-[var(--surface)]">
        {children}
      </div>
    </details>
  );
}
