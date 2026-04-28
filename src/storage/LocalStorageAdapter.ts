import type { EntryMap, IStorageAdapter, LogEntry } from '../types';

const STORAGE_KEY = 'luna_poop_tracker_v1';

export class LocalStorageAdapter implements IStorageAdapter {
  private read(): EntryMap {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as EntryMap;
    } catch {
      return {};
    }
  }

  private write(map: EntryMap): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  getAllEntries(): EntryMap {
    return this.read();
  }

  getEntry(date: string): LogEntry | undefined {
    return this.read()[date];
  }

  saveEntry(entry: LogEntry): void {
    const map = this.read();
    map[entry.date] = entry;
    this.write(map);
  }

  deleteEntry(date: string): void {
    const map = this.read();
    delete map[date];
    this.write(map);
  }
}
