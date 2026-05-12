import KpiCard from "@/components/KpiCard";

const kpis = [
  {
    label: "応募数",
    value: 1284,
    unit: "件",
    diff: "+12.4%",
    diffPositive: true,
    accent: "var(--color-info)",
    caption: "入口",
  },
  {
    label: "面接実施数",
    value: 312,
    unit: "件",
    diff: "+5.8%",
    diffPositive: true,
    accent: "var(--color-success)",
    caption: "選考中",
  },
  {
    label: "内定数",
    value: 48,
    unit: "件",
    diff: "-3.1%",
    diffPositive: false,
    accent: "var(--color-warning)",
    caption: "結果",
  },
  {
    label: "内定承諾率",
    value: 72.5,
    unit: "%",
    diff: "+1.9pt",
    diffPositive: true,
    accent: "var(--color-error)",
    caption: "成果",
  },
];

export default function Page() {
  return (
    <main
      className="min-h-screen px-6 py-10 md:px-12 md:py-16"
      style={{ background: "var(--color-bg)", color: "var(--color-text)" }}
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p
            className="text-sm tracking-widest uppercase mb-2"
            style={{ color: "var(--color-text-muted)" }}
          >
            Hiring Dashboard
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            採用の今を、<mark
              style={{
                background: "var(--color-highlight)",
                color: "var(--color-text)",
                padding: "0 0.25rem",
              }}
            >4つの数字</mark>で。
          </h1>
          <p
            className="mt-3 text-sm md:text-base"
            style={{ color: "var(--color-text-muted)" }}
          >
            入口から成果までの流れを、左から右へ追えるように並べました。（数値はダミーデータです）
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {kpis.map((k) => (
            <KpiCard key={k.label} {...k} />
          ))}
        </section>

        <footer
          className="mt-12 text-xs"
          style={{ color: "var(--color-text-light)" }}
        >
          * 前月比は前月同期間との比較。承諾率は内定数に対する承諾人数の割合。
        </footer>
      </div>
    </main>
  );
}