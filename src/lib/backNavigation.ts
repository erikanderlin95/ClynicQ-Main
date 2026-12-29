/** React Router's in-app index excludes unrelated browser history and the preview shell. */
export function hasPreviousAppPage(state: unknown): boolean {
  const index = (state as { idx?: unknown } | null)?.idx;
  return typeof index === "number" && Number.isInteger(index) && index > 0;
}
