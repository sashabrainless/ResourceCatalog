export const resources = [
  { title: 'HTML5', category: 'Frontend' },
  { title: 'CSS Grid', category: 'Frontend' },
  { title: 'Git', category: 'DevOps' },
  { title: 'Docker', category: 'DevOps' }
];

export function filterResources(items, query = '') {
  const q = query.trim().toLowerCase();
  return items.filter(item =>
    item.title.toLowerCase().includes(q));
}