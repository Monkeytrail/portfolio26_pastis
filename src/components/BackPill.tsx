import Link from 'next/link';

// Text arrows (←) render from a fallback font and sit off-centre; an SVG lines up exactly.
export function BackPill({ label }: { label?: string | null }) {
  const text = (label ?? 'Home').replace(/^←\s*/, '');
  return (
    <Link href="/" className="project-back-pill">
      <svg aria-hidden="true" width="11" height="11" viewBox="0 0 14 14" fill="none">
        <path d="M13 7H1M6 2L1 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {text}
    </Link>
  );
}
