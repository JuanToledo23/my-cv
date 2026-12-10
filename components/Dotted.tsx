/**
 * Text with " · " separators and " – " ranges: the dot is glued to the word before it
 * and a range never splits, so a wrapped line never starts with a lone dot or dash.
 */
export function Dotted({ text }: { text: string }) {
  return <>{text.replaceAll(" · ", " · ").replaceAll(" – ", " – ")}</>;
}
