import * as React from "react";

export interface CostRow {
  item: string;
  unit?: string;
  low?: string;
  high?: string;
  note?: string;
}

export interface CostTableProps {
  caption: string;
  /** Date the figures were gathered. Required for any published cost content. */
  dataAsOf: string;
  rows: CostRow[];
}

export function CostTable({ caption, dataAsOf, rows }: CostTableProps) {
  if (rows.length === 0) return null;

  return (
    <figure className="my-8">
      <div className="overflow-x-auto border border-border bg-surface">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface-sunken text-text-muted">
            <tr>
              {['Item', 'Satuan', 'Kisaran bawah', 'Kisaran atas', 'Catatan'].map((label) => (
                <th key={label} scope="col" className="px-5 py-3 font-mono text-3xs font-medium uppercase tracking-label">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-t border-border text-text-secondary">
                <th scope="row" className="px-5 py-4 font-medium text-text">
                  {row.item}
                </th>
                <td className="px-5 py-4">{row.unit ?? "—"}</td>
                <td className="px-5 py-4 font-mono">
                  {row.low ?? "—"}
                </td>
                <td className="px-5 py-4 font-mono">
                  {row.high ?? "—"}
                </td>
                <td className="px-5 py-4 text-text-secondary">{row.note ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 font-mono text-2xs leading-relaxed tracking-meta text-text-muted">
        {caption} · Data per {dataAsOf}. Angka bersifat indikatif dan perlu
        diverifikasi ulang untuk setiap proyek.
      </figcaption>
    </figure>
  );
}



