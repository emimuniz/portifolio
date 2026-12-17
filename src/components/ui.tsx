export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-grape">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-muted">{description}</p>}
    </div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-grape/25 bg-grape/5 px-3 py-1 text-sm font-medium text-ink-soft">
      {children}
    </li>
  );
}
