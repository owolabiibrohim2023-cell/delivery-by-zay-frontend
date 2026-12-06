export default function ServiceCardHighlights({ highlights = [] }) {
  if (!highlights.length) return null;

  return (
    <dl className="mt-5 space-y-3 rounded-xl border border-ink/10 bg-mist/70 p-4">
      {highlights.map(({ label, value, items }) => (
        <div key={label}>
          <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-deep">
            {label}
          </dt>
          {items ? (
            <dd>
              <ul className="mt-1.5 space-y-1 text-[12.5px] leading-relaxed text-ink/70">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          ) : (
            <dd className="mt-1 text-[12.5px] leading-relaxed text-ink/70">{value}</dd>
          )}
        </div>
      ))}
    </dl>
  );
}
