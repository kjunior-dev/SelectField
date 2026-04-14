import type { SectionCardProps } from "./types";

export function SectionCard({
  title,
  subtitle,
  children,
}: SectionCardProps) {
  return (
    <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] md:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
        {subtitle ? (
          <p className="mt-1 text-sm leading-6 text-slate-500">{subtitle}</p>
        ) : null}
      </div>

      <div className="grid gap-5 md:grid-cols-2">{children}</div>
    </section>
  );
}
