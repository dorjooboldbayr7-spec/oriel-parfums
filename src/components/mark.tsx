type OrielMarkProps = { className?: string; size?: number };

/** The arched-window monogram: an oriel window with a single mullion. */
export function OrielMark({ className, size = 28 }: OrielMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 32 40"
      width={size * 0.8}
    >
      <path
        d="M3 38V16C3 8.8 8.8 3 16 3s13 5.8 13 13v22H3Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M9 38V17.5C9 13.4 12.1 10 16 10s7 3.4 7 7.5V38" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 10v28" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
