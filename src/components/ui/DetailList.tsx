export interface DetailEntry {
  term: string
  detail: string
}

export function DetailList({ entries }: { entries: DetailEntry[] }) {
  return (
    <dl>
      {entries.map(({ term, detail }) => (
        <div key={term} className="border-t border-line py-3.5">
          <dt className="text-item font-semibold">{term}</dt>
          <dd className="mt-0.5 max-w-[58ch] text-muted">{detail}</dd>
        </div>
      ))}
    </dl>
  )
}
