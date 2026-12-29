// Small helpers for copy written in the data files.
// *word* becomes serif italic (<em>), the brand's only emphasis. plain() gives the same text without marks,
// for meta tags and aria-labels.
// A hyphen inside a word (avez-vous, e-mail) never breaks at the end of a line: a word joiner sits on both sides of it.
export const em = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/(\p{L})-(?=\p{L})/gu, '$1\u2060-\u2060');
export const plain = (s: string) => s.replace(/\*/g, '');
