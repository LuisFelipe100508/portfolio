// Preferências de aparência do visitante. Ficam só no navegador (localStorage).

export const STORAGE_KEY = "lf-preferences";

export const THEMES = [
  { value: "system", label: "Sistema" },
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
] as const;

export const ACCENTS = [
  { value: "aurora", label: "Aurora" },
  { value: "ocean", label: "Oceano" },
  { value: "sunset", label: "Pôr do sol" },
  { value: "forest", label: "Floresta" },
  { value: "rose", label: "Rosa" },
] as const;

export const TEXT_SIZES = [
  { value: "sm", label: "Pequeno" },
  { value: "md", label: "Médio" },
  { value: "lg", label: "Grande" },
] as const;

export const DENSITIES = [
  { value: "compact", label: "Compacta" },
  { value: "comfortable", label: "Padrão" },
  { value: "spacious", label: "Espaçosa" },
] as const;

export const WIDTHS = [
  { value: "narrow", label: "Estreita" },
  { value: "default", label: "Padrão" },
  { value: "wide", label: "Ampla" },
] as const;

export const EFFECTS = [
  { value: "full", label: "Completos" },
  { value: "simple", label: "Simples" },
] as const;

export const MOTIONS = [
  { value: "system", label: "Seguir o sistema" },
  { value: "reduce", label: "Reduzir" },
] as const;

export const PROJECT_LAYOUTS = [
  { value: "grid", label: "Grade" },
  { value: "list", label: "Lista" },
] as const;

type ValueOf<T extends readonly { value: string }[]> = T[number]["value"];

export type Preferences = {
  theme: ValueOf<typeof THEMES>;
  accent: ValueOf<typeof ACCENTS>;
  text: ValueOf<typeof TEXT_SIZES>;
  density: ValueOf<typeof DENSITIES>;
  width: ValueOf<typeof WIDTHS>;
  effects: ValueOf<typeof EFFECTS>;
  motion: ValueOf<typeof MOTIONS>;
  projects: ValueOf<typeof PROJECT_LAYOUTS>;
};

export const defaultPreferences: Preferences = {
  theme: "system",
  accent: "aurora",
  text: "md",
  density: "comfortable",
  width: "default",
  effects: "full",
  motion: "system",
  projects: "grid",
};

// Nomes das preferências, usados como atributos data-* no <html>.
export const PREFERENCE_KEYS = Object.keys(
  defaultPreferences,
) as (keyof Preferences)[];

// Devolve o valor se ele estiver na lista de opções; senão, o valor padrão.
function pick<T extends readonly { value: string }[]>(
  options: T,
  value: unknown,
  fallback: ValueOf<T>,
): ValueOf<T> {
  const found = options.find((option) => option.value === value);
  return found ? (found.value as ValueOf<T>) : fallback;
}

export function loadPreferences(): Preferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPreferences;

    const data = JSON.parse(raw) as Record<string, unknown>;
    return {
      theme: pick(THEMES, data.theme, defaultPreferences.theme),
      accent: pick(ACCENTS, data.accent, defaultPreferences.accent),
      text: pick(TEXT_SIZES, data.text, defaultPreferences.text),
      density: pick(DENSITIES, data.density, defaultPreferences.density),
      width: pick(WIDTHS, data.width, defaultPreferences.width),
      effects: pick(EFFECTS, data.effects, defaultPreferences.effects),
      motion: pick(MOTIONS, data.motion, defaultPreferences.motion),
      projects: pick(
        PROJECT_LAYOUTS,
        data.projects,
        defaultPreferences.projects,
      ),
    };
  } catch {
    return defaultPreferences;
  }
}

export function savePreferences(preferences: Preferences): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Armazenamento indisponível (modo privado, por exemplo): ignora.
  }
}

// Copia as preferências para atributos do <html>. O CSS reage a eles.
export function applyPreferences(preferences: Preferences): void {
  const root = document.documentElement;
  for (const key of PREFERENCE_KEYS) {
    root.dataset[key] = preferences[key];
  }
}

// Script que roda no <head>, antes da primeira pintura, para evitar o "flash"
// do tema errado. É montado só com constantes: nenhum dado do visitante entra
// no código do script.
export const preferencesInitScript = `(function(){try{var p=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)})||"{}");var r=document.documentElement;${JSON.stringify(
  PREFERENCE_KEYS,
)}.forEach(function(k){if(typeof p[k]==="string")r.dataset[k]=p[k];});}catch(e){}})();`;