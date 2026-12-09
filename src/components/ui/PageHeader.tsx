export function PageHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="border-b border-gold-500/50 bg-surface">
      <div className="wrap py-14 md:py-20">
        <h1 className="max-w-3xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-xl text-muted">{lead}</p>
      </div>
    </div>
  );
}
