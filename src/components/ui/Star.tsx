/** The eight-point star from the logo, used as a marker. */
export function Star({ className = "size-4" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`khatam inline-block shrink-0 bg-gold-500 ${className}`} />
  );
}
