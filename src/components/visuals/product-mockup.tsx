import { cn } from "@/lib/utils";

type ProductMockupProps = {
  accent: "emerald" | "orange" | "violet" | "sky";
  title: string;
  compact?: boolean;
};

const accentStyles = {
  emerald: {
    text: "text-emerald-300",
    bg: "bg-emerald-400",
    border: "border-emerald-300/30",
    glow: "shadow-[0_0_80px_rgba(16,185,129,0.2)]",
  },
  orange: {
    text: "text-orange-300",
    bg: "bg-orange-400",
    border: "border-orange-300/30",
    glow: "shadow-[0_0_80px_rgba(249,115,22,0.2)]",
  },
  violet: {
    text: "text-violet-300",
    bg: "bg-violet-400",
    border: "border-violet-300/30",
    glow: "shadow-[0_0_80px_rgba(139,92,246,0.24)]",
  },
  sky: {
    text: "text-sky-300",
    bg: "bg-sky-400",
    border: "border-sky-300/30",
    glow: "shadow-[0_0_80px_rgba(56,189,248,0.22)]",
  },
};

export function ProductMockup({
  accent,
  title,
  compact = false,
}: ProductMockupProps) {
  const styles = accentStyles[accent];

  return (
    <div
      className={cn(
        "relative h-full min-h-[300px] overflow-hidden rounded-[8px] border bg-[#04070d]",
        styles.border,
        styles.glow,
      )}
    >
      <div
        className={cn(
          "absolute -right-20 -top-20 size-56 rounded-full blur-3xl",
          styles.bg,
        )}
      />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08),transparent_38%),radial-gradient(circle_at_20%_85%,rgba(255,255,255,0.08),transparent_24%)]" />
      <div className="relative flex h-full min-h-[300px] flex-col p-4 sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "grid size-10 place-items-center rounded-[8px] text-sm font-black text-slate-950",
                styles.bg,
              )}
            >
              {title.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <p className="font-display text-base font-semibold text-white">
                {title}
              </p>
              <p className="text-xs text-white/45">Operational dashboard</p>
            </div>
          </div>
          <span className="h-9 rounded-[8px] border border-white/10 bg-white/[0.055] px-3 py-2 text-xs text-white/60">
            Live
          </span>
        </div>

        <div className="grid flex-1 gap-3 pt-4 sm:grid-cols-[0.74fr_1.26fr]">
          <div className="hidden rounded-[8px] border border-white/10 bg-black/25 p-3 sm:block">
            {["Dashboard", "Clientes", "Relatórios", "Automação", "Dados"].map(
              (item, index) => (
                <div
                  className={cn(
                    "mb-2 flex items-center gap-2 rounded-[8px] px-3 py-2 text-xs",
                    index === 0
                      ? "bg-white/[0.08] text-white"
                      : "text-white/45",
                  )}
                  key={item}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      index === 0 ? styles.bg : "bg-white/25",
                    )}
                  />
                  {item}
                </div>
              ),
            )}
          </div>

          <div className="grid gap-3">
            <div className="grid grid-cols-3 gap-3">
              {["Receita", "Leads", "Score"].map((metric, index) => (
                <div
                  className="rounded-[8px] border border-white/10 bg-white/[0.045] p-3"
                  key={metric}
                >
                  <p className="text-[11px] text-white/45">{metric}</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {index === 0 ? "R$ 48k" : index === 1 ? "378" : "92"}
                  </p>
                  <p className={cn("mt-1 text-[11px]", styles.text)}>
                    +{index === 2 ? "18" : "28"}%
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-medium text-white/70">Performance</p>
                <span className={cn("text-xs", styles.text)}>Meta ativa</span>
              </div>
              <div className="flex h-28 items-end gap-2">
                {[34, 46, 42, 62, 58, 76, 68, 86].map((height, index) => (
                  <span
                    className={cn(
                      "flex-1 rounded-t-[4px] bg-white/10",
                      index > 4 && styles.bg,
                    )}
                    key={height}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            {!compact && (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-xs text-white/45">Próxima ação</p>
                  <p className="mt-2 text-sm text-white/80">
                    Priorizar alto potencial
                  </p>
                </div>
                <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-xs text-white/45">IA</p>
                  <p className="mt-2 text-sm text-white/80">
                    Script pronto para envio
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
