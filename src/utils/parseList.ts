// Removes a leading list marker: "- ", "* ", "1. ", "1) ", "[ ] ", "- [x] ",
// or a symbol such as "•", "☐", "☑", "✓", "✅" (a space after the symbol is optional).
const LIST_MARKER = /^\s*(?:(?:[-*]|\d+[.)])\s+|[•▪●○☐☑☒□■✓✔✅]\s*)?(?:\[[ xX]?\]\s*)?/;

/** Turns pasted text into one task per non-empty line. */
export const parseTodoLines = (text: string): string[] =>
    text
        .split(/\r?\n/)
        .map((line) => line.replace(LIST_MARKER, '').trim())
        .filter((line) => line.length > 0);
