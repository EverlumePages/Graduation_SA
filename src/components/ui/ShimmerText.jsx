import clsx from 'clsx';

// Inline gold-shimmer text — for words/phrases inside paragraphs.
export default function ShimmerText({ children, className = '' }) {
  return (
    <span className={clsx('text-shimmer font-semibold', className)}>
      {children}
    </span>
  );
}
