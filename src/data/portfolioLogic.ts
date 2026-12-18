export type PortfolioTheme = 'dark' | 'light';
export const themeKey = 'ny-portfolio-theme';
export const sectionIds = ['home', 'projects', 'about', 'skills', 'insights', 'contact'] as const;
export type SectionId = (typeof sectionIds)[number];

export function resolveInitialTheme(value?: string | null): PortfolioTheme {
  return value === 'light' ? 'light' : 'dark';
}

export function getNextTheme(current: PortfolioTheme): PortfolioTheme {
  return current === 'dark' ? 'light' : 'dark';
}

export function activeSection(tops: number[], offset: number, atEnd: boolean): SectionId {
  if (atEnd) return 'contact';
  for (let i = sectionIds.length - 1; i >= 0; i--) {
    if (tops[i] <= offset) return sectionIds[i];
  }
  return 'home';
}

export async function copyAddress(address: string, clipboard?: Pick<Clipboard, 'writeText'>) {
  if (!clipboard) return 'fallback';
  try {
    await clipboard.writeText(address);
    return 'copied';
  } catch {
    return 'fallback';
  }
}
