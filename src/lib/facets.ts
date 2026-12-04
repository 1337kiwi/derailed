// Options for one filter select: the values that occur in the table, in vocabulary order.
export type Facet = { dim: string; options: { value: string; label: string }[] };

export function facet(dim: string, vocab: Record<string, { label: string }>, present: Iterable<string>): Facet {
  const seen = new Set(present);
  return { dim, options: Object.entries(vocab).filter(([id]) => seen.has(id)).map(([value, v]) => ({ value, label: v.label })) };
}
