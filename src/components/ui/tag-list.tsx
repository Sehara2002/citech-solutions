export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="annotation rounded-full bg-wash/80 px-3 py-1 text-graphite"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
