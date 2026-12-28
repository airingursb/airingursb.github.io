import { useEffect, useSyncExternalStore, type CSSProperties } from 'react';

export interface BrandTheme {
  id: 'green' | 'red' | 'yellow' | 'blue' | 'purple';
  /** Chinese, English. */
  name: readonly [string, string];
  label: readonly [string, string];
  hex: string;
  /** The colour as text: readable on the light and the dark card. */
  text: string;
  darkHex: string;
  inkOnSolid: string;
  softBg: string;
  note: readonly [string, string];
}

export const BRAND_THEMES: readonly BrandTheme[] = [
  {
    id: 'green',
    name: ['绿', 'Green'],
    label: ['翠绿', 'emerald'],
    hex: '#15803d',
    text: '#15803d',
    darkHex: '#22c55e',
    inkOnSolid: '#ffffff',
    softBg: 'rgba(21, 128, 61, 0.11)',
    note: [
      '开斋节用它正合适，到爪哇南海岸就犯了忌；在越南说「xanh 色按钮」，别人还分不清是不是它。',
      "Right for Hari Raya, wrong for Java's south coast. And ask a Vietnamese user to tap the “xanh” button, and they can't be sure you mean this one.",
    ],
  },
  {
    id: 'red',
    name: ['红', 'Red'],
    label: ['绯红', 'crimson'],
    hex: '#dc2626',
    text: '#dc2626',
    darkHex: '#ef4444',
    inkOnSolid: '#ffffff',
    softBg: 'rgba(220, 38, 38, 0.11)',
    note: [
      '过年很喜庆，到新加坡股市是跌；在泰国别拿它写人名，在印尼梭罗它是丧旗的颜色。',
      "Festive at Lunar New Year, a falling price on Singapore's stock market. Don't write names in it in Thailand. In Solo, Indonesia, it's the colour of the mourning flag.",
    ],
  },
  {
    id: 'yellow',
    name: ['黄', 'Yellow'],
    label: ['姜黄', 'turmeric'],
    hex: '#eab308',
    text: '#8a5a00',
    darkHex: '#eab308',
    inkOnSolid: '#1f2328',
    softBg: 'rgba(202, 138, 4, 0.14)',
    note: [
      '在泰国是星期一和国王的颜色；到了雅加达，门口挂一面小黄旗，说明这家有人去世。',
      'In Thailand it belongs to Monday and the King. In Jakarta, a small yellow flag by the door means someone in the house has died.',
    ],
  },
  {
    id: 'blue',
    name: ['蓝', 'Blue'],
    label: ['海蓝', 'sea blue'],
    hex: '#1d4ed8',
    text: '#1d4ed8',
    darkHex: '#3b82f6',
    inkOnSolid: '#ffffff',
    softBg: 'rgba(29, 78, 216, 0.11)',
    note: [
      '越南语里它和绿同叫 xanh；浅蓝在越南行情牌是跌停，在泰国是星期五的颜色。',
      'Vietnamese calls it xanh, the same word as green. Light blue is limit-down on a Vietnamese price board, and Friday in Thailand.',
    ],
  },
  {
    id: 'purple',
    name: ['紫', 'Purple'],
    label: ['兰紫', 'orchid'],
    hex: '#7c3aed',
    text: '#7c3aed',
    darkHex: '#a855f7',
    inkOnSolid: '#ffffff',
    softBg: 'rgba(124, 58, 237, 0.11)',
    note: [
      '越南行情牌上是涨停，印尼的清真标识也用它；泰国不少人办婚礼会避开。',
      "Limit-up on a Vietnamese price board, and the main colour of Indonesia's halal label. Many Thais avoid it at weddings.",
    ],
  },
] as const;

const STORAGE_KEY = 'sea-color-theme';

/** Pair with the `sc-tc` class: theme-coloured text that follows light and dark mode. */
export const themeText = (theme: BrandTheme) => ({ '--tc': theme.text, '--tc-dark': theme.darkHex }) as CSSProperties;

let currentIndex = 0;
let hydrated = false;
const themeListeners = new Set<() => void>();

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

export function setThemeIndex(index: number) {
  if (index < 0 || index >= BRAND_THEMES.length) return;
  currentIndex = index;
  try {
    localStorage.setItem(STORAGE_KEY, BRAND_THEMES[index].id);
  } catch {
    // Ignore unavailable storage.
  }
  themeListeners.forEach((fn) => fn());
}

export function useBrandTheme() {
  const index = useSyncExternalStore(
    subscribeTheme,
    () => currentIndex,
    () => 0,
  );

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const found = BRAND_THEMES.findIndex((t) => t.id === saved);
        if (found >= 0 && found !== currentIndex) {
          currentIndex = found;
          themeListeners.forEach((fn) => fn());
        }
      }
    } catch {
      // Ignore unavailable storage.
    }
  }, []);

  return {
    index,
    theme: BRAND_THEMES[index],
    setIndex: setThemeIndex,
  };
}

// Page-wide grayscale toggle shared across islands
let pageGray = false;
const grayListeners = new Set<() => void>();

function subscribeGray(listener: () => void) {
  grayListeners.add(listener);
  return () => {
    grayListeners.delete(listener);
  };
}

export function setPageGray(next: boolean) {
  pageGray = next;
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('sc-page-gray', next);
  }
  grayListeners.forEach((fn) => fn());
}

export function usePageGray() {
  return useSyncExternalStore(
    subscribeGray,
    () => pageGray,
    () => false,
  );
}
