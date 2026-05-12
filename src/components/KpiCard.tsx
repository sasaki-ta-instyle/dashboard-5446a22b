type Props = {
  label: string;
  value: number;
  unit: string;
  diff: string;
  diffPositive: boolean;
  accent: string;
  caption: string;
};

export default function KpiCard({
  label,
  value,
  unit,
  diff,
  diffPositive,
  accent,
  caption,
}: Props) {
  const display =
    unit === "%" ? value.toFixed(1) : value.toLocaleString("ja-JP");

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between min-h-[180px]"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--glass-border-w)",
      }}
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-1"
        style={{ background: accent }}
      />

      <div className="flex items-start justify-between">
        <div>
          <p
            className="text-xs tracking-widest uppercase mb-1"
            style={{ color: "var(--color-text-light)" }}
          >
            {caption}
          </p>
          <h2 className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>
            {label}
          </h2>
        </div>
        <span
          className="inline-block h-2 w-2 rounded-full mt-2"
          style={{ background: accent }}
        />
      </div>

      <div className="flex items-baseline gap-1 mt-4">
        <span className="text-4xl md:text-5xl font-semibold tracking-tight tabular-nums">
          {display}
        </span>
        <span
          className="text-sm"
          style={{ color: "var(--color-text-muted)" }}
        >
          {unit}
        </span>
      </div>

      <div
        className="mt-4 text-xs tabular-nums"
        style={{
          color: diffPositive ? "var(--color-success)" : "var(--color-error)",
        }}
      >
        前月比 {diff}
      </div>
    </article>
  );
}