const MAX_WIDTH = 72;

function formatValue(value: unknown, indent: string): string {
  if (typeof value !== "object" || value === null) return JSON.stringify(value);

  const entries = Object.entries(value);
  const line = `{ ${entries
    .map(([key, item]) => `${key}: ${formatValue(item, "")}`)
    .join(", ")} }`;
  if (indent.length + line.length <= MAX_WIDTH) return line;

  const inner = `${indent}  `;
  return `{\n${entries
    .map(([key, item]) => `${inner}${key}: ${formatValue(item, inner)},\n`)
    .join("")}${indent}}`;
}

function formatProp([name, value]: [string, unknown]): string {
  if (value === true) return name;
  if (typeof value === "string") return `${name}=${JSON.stringify(value)}`;

  return `${name}={${formatValue(value, "  ")}}`;
}

/** The code that renders a component with these props. */
export default function toJsx(component: string, props: object): string {
  if (Object.keys(props).length === 0) return `<${component} />`;

  const lines = Object.entries(props).map((prop) => `  ${formatProp(prop)}\n`);

  return `<${component}\n${lines.join("")}/>`;
}
