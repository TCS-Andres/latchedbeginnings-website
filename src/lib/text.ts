/**
 * Split a paragraph into its first sentence and the remainder, so a section
 * can set the opening sentence as a larger lead without changing the copy.
 * Abbreviations such as "Dr." never end a sentence. Returns an empty rest when
 * the paragraph is a single sentence or the first sentence is too long to read
 * well as a lead.
 */
export function splitLead(
  text: string,
  maxLead = 190,
): { lead: string; rest: string } {
  const match = /(?<!\b(?:Dr|Mr|Mrs|Ms|St|vs|e\.g|i\.e))[.!?](?=\s+[A-Z"])/.exec(
    text,
  );
  if (!match) return { lead: text, rest: "" };
  const end = match.index + 1;
  const lead = text.slice(0, end).trim();
  const rest = text.slice(end).trim();
  if (!rest || lead.length > maxLead) return { lead: text, rest: "" };
  return { lead, rest };
}
