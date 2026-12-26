interface MonthlyRevenueBarsProps {
  rows: readonly {
    month: string;
    revenue: string;
    nights: string;
    occupancy: string;
    adr?: string;
    note?: string;
    amount: number;
  }[];
  caption: string;
}

export function MonthlyRevenueBars({ rows, caption }: MonthlyRevenueBarsProps) {
  const maxAmount = Math.max(...rows.map((row) => row.amount), 1);

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-6 md:p-8 shadow-sm">
      <p className="text-sm text-black/55 font-medium mb-6">{caption}</p>
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.month} className="grid grid-cols-1 md:grid-cols-[7rem_1fr] gap-2 md:gap-4 items-center">
            <div className="font-black text-sm uppercase tracking-widest text-black/70">{row.month}</div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                <span className="font-black text-black">{row.revenue}</span>
                <span className="text-xs font-semibold text-black/50">
                  {row.nights} · {row.occupancy}
                  {row.adr ? ` · ${row.adr}` : ''}
                  {row.note ? ` · ${row.note}` : ''}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-primary/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.max((row.amount / maxAmount) * 100, row.amount > 0 ? 2 : 0)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
