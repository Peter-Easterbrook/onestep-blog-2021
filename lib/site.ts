export const site = {
  name: 'OneStep Blog',
  url: 'https://blog.onestepweb.dev',
  description: 'Tips, tricks and notes on web development from OneStep Web.',
  postsPerPage: 6,
};

/** Swatch colour per category. A category without an entry gets the neutral fallback. */
const categoryColors: Record<string, string> = {
  JavaScript: '#e3b505',
  CSS: '#2f7de1',
  Python: '#2e9e5b',
  PHP: '#8a5fd3',
  Ruby: '#d0342c',
  Markdown: '#ec7a1c',
};

export const categoryColor = (category: string) =>
  categoryColors[category] ?? '#8795a5';
