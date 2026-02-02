export interface DocumentItem {
  id: string;
  title: string;
  date: string;
  url: string;
  description: string;
  category: string;
  hideNew?: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface AppConfig {
  PASSWORD: string;
  COLORS: {
    PRIMARY: string;
    SECONDARY: string;
  };
}

export type DocType = 'regulation' | 'other';

export interface DocPreviewState {
  title: string;
  url: string;
  type: DocType;
}