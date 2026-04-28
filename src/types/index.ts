export const TAGS = [
  'normal',
  'diarrhea',
  'constipation',
  'pain while pooping',
  'blood in stool',
  'mucus',
  'straining',
  'incomplete',
  'vomiting nearby',
] as const;

export type Tag = (typeof TAGS)[number];

export interface LogEntry {
  date: string;
  poopCount: number;
  peeCount: number;
  tags: Tag[];
  notes: string;
}

export type EntryMap = Record<string, LogEntry>;

export interface IStorageAdapter {
  getAllEntries(): EntryMap;
  getEntry(date: string): LogEntry | undefined;
  saveEntry(entry: LogEntry): void;
  deleteEntry(date: string): void;
}
