import {
  applyPreferences,
  defaultPreferences,
  loadPreferences,
  savePreferences,
  type Preferences,
} from "./preferences";

// Pequeno "banco" das preferências, para ser lido com useSyncExternalStore.

let current: Preferences | null = null;
const listeners = new Set<() => void>();

export function getSnapshot(): Preferences {
  if (current === null) current = loadPreferences();
  return current;
}

export function getServerSnapshot(): Preferences {
  return defaultPreferences;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updatePreferences(changes: Partial<Preferences>): void {
  current = { ...getSnapshot(), ...changes };
  savePreferences(current);
  applyPreferences(current);
  listeners.forEach((listener) => listener());
}

export function resetPreferences(): void {
  updatePreferences(defaultPreferences);
}