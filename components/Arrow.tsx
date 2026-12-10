/** Arrow for buttons; moves in its direction on hover through the motion layer. */
export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      data-arrow={down ? "down" : "right"}
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="relative size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d={down ? "M8 2v11M4 9l4 4 4-4" : "M2 8h11M9 4l4 4-4 4"} />
    </svg>
  );
}
