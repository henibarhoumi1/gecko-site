// Small helpers for copy written in the data files.
// *word* becomes serif italic (<em>), the brand's only emphasis. plain() gives the same text without marks,
// for meta tags and aria-labels.
export const em = (s: string) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plain = (s: string) => s.replace(/\*/g, '');
