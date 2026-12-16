import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";

export function PageHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8 flex items-start gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-600">
        <Icon className="size-6" />
      </span>
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
        <p className="mt-1 text-gray-600">{subtitle}</p>
      </div>
    </div>
  );
}

/** Card pentru o funcție care vine într-o etapă următoare. */
export function ComingSoon({ stage, items }: { stage: number; items: string[] }) {
  return (
    <div className="rounded-3xl border border-brand-100 bg-white p-8 shadow-sm">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
        <Sparkles className="size-4" />
        În curând · Etapa {stage}
      </div>
      <p className="mb-4 font-medium text-ink">Ce vei putea face aici:</p>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-gray-700">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
