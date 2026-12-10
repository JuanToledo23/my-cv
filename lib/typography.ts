/**
 * Glue one- and two-letter words ("a", "to", "de") to the word after them with a
 * no-break space, so a heading never ends a line on a dangling short word.
 */
export function noDanglingShortWords(text: string): string {
  return text.replace(/(^|\s)(\S{1,2})\s+/g, (_m, lead: string, word: string) => `${lead}${word} `);
}
