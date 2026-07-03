export interface DeckCard {
  id: string;
  word: string;
  translation: string;
  lang: string;
  level: string;
  theme: string;
}

/**
 * Five product-preview cards, five native languages (uk and pl first — launch markets).
 * Scene backgrounds are CSS placeholders until the real 9:16 photos are generated
 * (prompts live in docs/photo-style.md); swap happens in DemoDeck.astro.
 */
export const deckCards: DeckCard[] = [
  { id: 'sunrise', word: 'sunrise', translation: 'світанок', lang: 'українською', level: 'A2', theme: 'Nature' },
  { id: 'harbor', word: 'harbor', translation: 'przystań', lang: 'po polsku', level: 'B1', theme: 'Travel' },
  { id: 'lantern', word: 'lantern', translation: 'die Laterne', lang: 'auf Deutsch', level: 'B1', theme: 'Objects' },
  { id: 'meadow', word: 'meadow', translation: 'prairie', lang: 'en français', level: 'B2', theme: 'Nature' },
  { id: 'glimmer', word: 'glimmer', translation: 'lampejo', lang: 'em português', level: 'C1', theme: 'Light' },
];
