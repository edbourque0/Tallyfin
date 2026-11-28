/**
 * The Protocol mark: a lowercase p cut from the wordmark's grotesque (15° spur, flat-cut descender)
 * with a signal LED in its counter. The letter is the ground's foreground, the LED is always signal.
 * At 32px and below it uses the small cut: a bigger counter and LED so the light still reads.
 */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  const small = size <= 32;
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <g transform="translate(-10 -12)">
        <path d="M60 63.6 L96 54 V232 H60 Z" fill="var(--foreground)" />
        <path
          fillRule="evenodd"
          d={
            small
              ? 'M84 118 a66 70 0 1 0 132 0 a66 70 0 1 0 -132 0 Z M116 118 a36 46 0 1 0 72 0 a36 46 0 1 0 -72 0 Z'
              : 'M84 118 a66 70 0 1 0 132 0 a66 70 0 1 0 -132 0 Z M120 118 a32 40 0 1 0 64 0 a32 40 0 1 0 -64 0 Z'
          }
          fill="var(--foreground)"
        />
        <circle cx="152" cy="118" r={small ? 24 : 16} fill="var(--signal)" />
      </g>
    </svg>
  );
}

/** Wordmark: the app's name in Bricolage Grotesque 600 at -0.04em, lowercased by CSS (screen readers still read "Tallyfin"). */
export function Wordmark({ className }: { className?: string }) {
  return <span className={`wordmark ${className ?? ''}`}>Tallyfin</span>;
}
