interface CadRegistrationMarksProps {
  readonly offset?: 'tight' | 'normal';
  readonly tone?: 'primary' | 'subtle';
}

const POSITION_CLASSES = {
  tight: [
    'top-1 left-1',
    'top-1 right-1',
    'bottom-1 left-1',
    'right-1 bottom-1',
  ],
  normal: [
    'top-2 left-2',
    'top-2 right-2',
    'bottom-2 left-2',
    'right-2 bottom-2',
  ],
} as const;

/**
 * Renders four 1px CAD crosshair registration marks (+) at the corners of a
 * relative container, replacing legacy L-brackets with drafting alignment targets.
 */
export function CadRegistrationMarks({
  offset = 'normal',
  tone = 'primary',
}: CadRegistrationMarksProps) {
  const positions = POSITION_CLASSES[offset];
  const sizeClass = offset === 'tight' ? 'h-2 w-2' : 'h-2.5 w-2.5';
  const strokeClass =
    tone === 'primary' ? 'bg-accent-primary/85' : 'bg-accent-primary/55';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {positions.map((posClass) => (
        <span
          key={posClass}
          className={`pointer-events-none absolute z-10 flex items-center justify-center ${sizeClass} ${posClass}`}
        >
          <span className={`absolute h-px w-full ${strokeClass}`} />
          <span className={`absolute h-full w-px ${strokeClass}`} />
        </span>
      ))}
    </div>
  );
}
