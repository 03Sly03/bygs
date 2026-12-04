/**
 * Jeu d'icônes SVG minimaliste (grille 24×24, trait 1.75).
 * Rendu via des attributs `d` liés par Angular : aucun innerHTML, donc
 * aucun risque d'injection.
 */
const circle = (cx: number, cy: number, r: number): string =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const ICONS = {
  target: [circle(12, 12, 9), circle(12, 12, 5), circle(12, 12, 1)],
  euro: ['M17 6.5A6.5 6.5 0 1 0 17 17.5', 'M4 10h9', 'M4 14h9'],
  bolt: ['M13 2L4 14h7l-1 8l9-12h-7l1-8z'],
  user: [circle(12, 8, 4), 'M4 21c0-4 3.6-7 8-7s8 3 8 7'],
  users: [circle(9, 8, 3.5), 'M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6', 'M15.5 4.6a3.5 3.5 0 0 1 0 6.8', 'M18 14.4c2 .7 3.5 2.7 3.5 5.6'],
  shield: ['M12 3l8 3v6c0 4.5-3.4 8.3-8 9c-4.6-.7-8-4.5-8-9V6l8-3z', 'M9 12l2 2l4-4'],
  lock: ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  gift: ['M4 11h16v10H4z', 'M3 7h18v4H3z', 'M12 7v14', 'M12 7C10.5 4 7 3.5 7 5.8C7 7 9.5 7 12 7z', 'M12 7c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7z'],
  star: ['M12 3l2.6 5.6l6.1.7l-4.5 4.2l1.2 6L12 16.5l-5.4 3l1.2-6l-4.5-4.2l6.1-.7z'],
  chat: ['M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'],
  trending: ['M3 17l6-6l4 4l8-8', 'M15 7h6v6'],
  building: ['M4 21V5l8-3v19', 'M12 8h8v13', 'M2 21h20', 'M7 8h2', 'M7 12h2', 'M7 16h2', 'M15 12h2', 'M15 16h2'],
  helmet: ['M2 18.5h20', 'M4 18.5V17a8 8 0 0 1 16 0v1.5', 'M9.5 9.5v-3h5v3', 'M7.5 12.5v2', 'M16.5 12.5v2'],
  search: [circle(11, 11, 7), 'M20 20l-4-4'],
  file: ['M6 3h9l4 4v14H6z', 'M14 3v5h5', 'M9 13h7', 'M9 17h5'],
  check: ['M5 12l5 5l9-10'],
  arrow: ['M5 12h14', 'M13 6l6 6l-6 6'],
  pin: ['M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z', circle(12, 9, 2)],
  clock: [circle(12, 12, 9), 'M12 7v5l3 2'],
  award: [circle(12, 9, 6), 'M8.5 14l-1.5 7l5-3l5 3l-1.5-7'],
  scale: ['M12 3v18', 'M5 21h14', 'M4 7h16', 'M4 7l-3 7a3.5 3.5 0 0 0 6 0z', 'M20 7l-3 7a3.5 3.5 0 0 0 6 0z'],
} satisfies Record<string, string[]>;

export type IconName = keyof typeof ICONS;
