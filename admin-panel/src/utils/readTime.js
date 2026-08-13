/** Rough estimate: 200 words/min, based on plain text length of the HTML content. */
export function estimateReadTime(html = "") {
  const text = html.replace(/<[^>]*>/g, " ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
