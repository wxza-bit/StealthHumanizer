/** Run a text transform on each paragraph so blank-line breaks survive. */
export function perParagraph(text: string, transform: (paragraph: string) => string): string {
  return text.split(/\n\s*\n/).filter((p) => p.trim()).map((p) => transform(p.trim())).join('\n\n');
}
