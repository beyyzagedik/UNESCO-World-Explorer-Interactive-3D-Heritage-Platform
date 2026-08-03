/**
 * A stylised temple glyph evoking the World Heritage emblem's classical motif.
 * Deliberately not a reproduction of the UNESCO emblem, whose use is
 * restricted — this is a generic heritage marker for the card chrome.
 */
export default function UnescoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role="img"
      aria-label="World Heritage"
    >
      <circle cx="16" cy="16" r="14.25" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
      <path
        d="M6.5 24.5h19M8.5 24.5v-9m5 9v-9m5 9v-9m5 9v-9M7 15.5h18L16 8.5 7 15.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
