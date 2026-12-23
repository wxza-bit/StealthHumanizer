/** Run a text transform on each paragraph so blank-line breaks survive. */
export function perParagraph(text: string, transform: (paragraph: string) => string): string {
  return text.split(/\n\s*\n/).filter((p) => p.trim()).map((p) => transform(p.trim())).join('\n\n');
}

/** Replace dashes used as punctuation with commas; hyphenated words and number ranges stay. */
export function stripDashes(text: string): string {
  return text
    .replace(/(?<=\d)[ \t]*[\u2013\u2014][ \t]*(?=\d)/g, ' to ')
    .replace(/[ \t]*(?:[\u2014\u2015]|[ \t](?:\u2013|--?)[ \t])[ \t]*/g, ', ')
    .replace(/,\s*(?=[,.;:!?])/g, '');
}
