export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="inline-block space-y-2.5 text-left text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 fill-none stroke-brand stroke-2">
            <path d="m4 10.5 4 4 8-9" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}
