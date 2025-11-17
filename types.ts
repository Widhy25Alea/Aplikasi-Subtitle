export interface Subtitle {
  id: number;
  start: number;
  end: number;
  text: string;
}

export type Tool = 'select' | 'cut' | 'text' | 'audio' | 'filter';
