import { beforeEach, describe, expect, it } from "vitest";

import {
  STORAGE_KEY,
  defaultPreferences,
  loadPreferences,
  savePreferences,
} from "@/lib/preferences";

describe("preferências do visitante", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("usa os padrões quando nada foi salvo", () => {
    expect(loadPreferences()).toEqual(defaultPreferences);
  });

  it("ignora valores inválidos e mantém os válidos", () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ accent: "banana", theme: "dark" }),
    );

    const prefs = loadPreferences();
    expect(prefs.accent).toBe(defaultPreferences.accent);
    expect(prefs.theme).toBe("dark");
  });

  it("volta aos padrões se o JSON estiver corrompido", () => {
    window.localStorage.setItem(STORAGE_KEY, "{isto não é json");
    expect(loadPreferences()).toEqual(defaultPreferences);
  });

  it("salva e lê de volta as escolhas", () => {
    savePreferences({ ...defaultPreferences, accent: "ocean", text: "lg" });

    const prefs = loadPreferences();
    expect(prefs.accent).toBe("ocean");
    expect(prefs.text).toBe("lg");
  });
});