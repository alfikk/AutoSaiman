import { cn } from "@/lib/utils";

type Fact = { value: string; label: string; hidden?: boolean };

/**
 * Полоса фактов: «С 2009 года — на рынке автозапчастей». Скрытые факты
 * (`"hidden": true` в JSON) не выводятся; если видимых нет, полосы нет.
 */
export function FactStrip({
  facts,
  className,
}: {
  facts: Fact[];
  className?: string;
}) {
  const visible = facts.filter((fact) => !fact.hidden);
  if (visible.length === 0) return null;

  return (
    <ul
      className={cn(
        "mx-auto mb-10 grid max-w-4xl gap-px overflow-hidden rounded-card border border-line bg-line sm:auto-cols-fr sm:grid-flow-col",
        className,
      )}
    >
      {visible.map((fact) => (
        <li key={fact.value} className="bg-white px-6 py-5 text-center">
          <p className="font-heading text-2xl font-semibold text-brand">
            {fact.value}
          </p>
          <p className="mt-1 text-sm text-muted">{fact.label}</p>
        </li>
      ))}
    </ul>
  );
}
