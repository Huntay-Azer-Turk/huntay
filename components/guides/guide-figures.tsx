import type { GuideBars, GuideTable } from "@/data/guides/types";
import { barValue } from "@/lib/guides";

type Lang = "en" | "tr";

/** Yatay çubuk grafiği: düz HTML, betiksiz. Her satırda ad ve değer yazdığı için ayrıca açıklama kutusu yok. */
export function GuideBarChart({ bars, locale }: { bars: GuideBars; locale: Lang }) {
  const max = bars.unit === "%" ? 100 : Math.max(...bars.rows.map((row) => row.value));
  const spotlight = bars.rows.some((row) => row.emphasis);
  const fill = (emphasis?: boolean) => (!spotlight || emphasis ? "bg-accent" : "bg-muted-foreground/50");
  return (
    <figure className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="text-sm font-medium text-foreground">{bars.caption[locale]}</figcaption>
      <ul className="mt-5 space-y-3">
        {bars.rows.map((row) => (
          <li key={row.label.en} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 text-sm">
            <span className={row.emphasis ? "font-semibold text-foreground" : "text-foreground"}>{row.label[locale]}</span>
            <span className="font-medium tabular-nums text-foreground">{barValue(row.value, bars.unit, locale)}</span>
            <span className="col-span-2 h-2 rounded-r bg-[var(--color-border)]" aria-hidden>
              <span className={`block h-2 rounded-r ${fill(row.emphasis)}`} style={{ width: `${Math.max((row.value / max) * 100, 0.4)}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function GuideDataTable({ table, locale }: { table: GuideTable; locale: Lang }) {
  const align = (column: number) => (column === 0 || table.textColumns?.includes(column) ? "text-left" : "text-right tabular-nums");
  const emphasized = (row: GuideTable["rows"][number]) => row[0].en === table.emphasisRow;
  const rowTone = (row: GuideTable["rows"][number]) => (emphasized(row) ? "bg-accent/10" : "");
  const rowTitle = (row: GuideTable["rows"][number]) =>
    `${emphasized(row) ? "font-semibold" : "font-normal"} ${table.rowTitlesOnOneLine ? "whitespace-nowrap" : ""}`;
  return (
    <figure className="mt-6">
      <figcaption className="text-sm font-medium text-foreground">{table.caption[locale]}</figcaption>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-border bg-card" tabIndex={0} role="region" aria-label={table.caption[locale]}>
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              {table.columns.map((column, index) => (
                <th key={column.en} scope="col" className={`px-4 py-3 font-medium ${align(index)}`}>
                  {column[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0].en} className={`border-b border-border last:border-0 ${rowTone(row)}`}>
                <th scope="row" className={`px-4 py-2.5 text-left text-foreground ${rowTitle(row)}`}>
                  {row[0][locale]}
                </th>
                {row.slice(1).map((cell, index) => (
                  <td key={table.columns[index + 1].en} className={`px-4 py-2.5 text-foreground ${align(index + 1)}`}>
                    {cell[locale]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
