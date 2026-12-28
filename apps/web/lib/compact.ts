/** Leaves out the undefined values, and the objects that end up empty. */
export default function compact<T extends object>(props: T): T {
  const entries = Object.entries(props).flatMap(([key, value]) => {
    if (value === undefined) return [];
    if (typeof value !== "object" || value === null) return [[key, value]];

    const inner = compact(value);
    return Object.keys(inner).length > 0 ? [[key, inner]] : [];
  });

  return Object.fromEntries(entries) as T;
}
