import * as simpleIcons from 'simple-icons';
import { technologies, type TechId } from '../data/technologies';

type SimpleIcon = { title: string; path: string; hex: string };

const registry = simpleIcons as unknown as Record<string, SimpleIcon | undefined>;

export function techInfo(id: TechId) {
  const tech: { label: string; category: string; icon?: string } = technologies[id];
  let path: string | undefined;
  if (tech.icon) {
    const key = 'si' + tech.icon.charAt(0).toUpperCase() + tech.icon.slice(1);
    path = registry[key]?.path;
    if (!path) throw new Error(`simple-icons has no icon "${tech.icon}" (technology "${id}")`);
  }
  return { label: tech.label, category: tech.category, path };
}

/** One or two letters for technologies without a brand icon. */
export function monogram(label: string) {
  const clean = label.replace(/[^A-Za-z0-9+#]/g, ' ').trim();
  const words = clean.split(/\s+/).filter((w) => !['and', 'of', 'the'].includes(w.toLowerCase()));
  return (words.length > 1 ? words[0][0] + words[1][0] : clean.slice(0, 2)).toUpperCase();
}
