/** A button for a link from the config. Says so plainly when the link is not set yet. */
export function ExternalButton({
  href,
  label,
  pending,
  primary = false,
}: {
  href: string;
  label: string;
  pending: string;
  primary?: boolean;
}) {
  if (!href) {
    return (
      <p className="inline-flex min-h-12 items-center rounded-sm border-2 border-dashed border-green-500 px-5 text-muted">
        {label}: {pending.toLowerCase()}
      </p>
    );
  }
  return (
    <a
      className={`btn ${primary ? "btn-primary" : "btn-secondary"}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  );
}
