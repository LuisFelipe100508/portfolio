"use client";

import { useRef, useSyncExternalStore } from "react";

import {
  ACCENTS,
  DENSITIES,
  EFFECTS,
  MOTIONS,
  PROJECT_LAYOUTS,
  TEXT_SIZES,
  THEMES,
  WIDTHS,
} from "@/lib/preferences";
import {
  getServerSnapshot,
  getSnapshot,
  resetPreferences,
  subscribe,
  updatePreferences,
} from "@/lib/preferences-store";

import OptionGroup from "./OptionGroup";

const accentOptions = ACCENTS.map((accent) => ({
  ...accent,
  swatch: accent.value,
}));

const sectionTitle =
  "font-display text-sm font-bold uppercase tracking-widest text-accent-primary";

export default function SettingsPanel() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefs = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Abrir configurações de aparência"
        onClick={() => dialogRef.current?.showModal()}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition duration-150 hover:border-accent-primary active:scale-95"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="8" cy="17" r="2" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="settings-title"
        onClick={(event) => {
          // Clique no fundo escurecido (fora da gaveta) fecha o painel.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
          className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md border-l border-border bg-background p-0 text-foreground"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 id="settings-title" className="font-display text-xl font-bold">
              Aparência e layout
            </h2>
            <button
              type="button"
              aria-label="Fechar configurações"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
            <section aria-labelledby="sec-aparencia">
              <h3 id="sec-aparencia" className={sectionTitle}>
                Aparência
              </h3>
              <div className="mt-4 space-y-5">
                <OptionGroup
                  legend="Tema"
                  name="theme"
                  value={prefs.theme}
                  options={THEMES}
                  onChange={(theme) => updatePreferences({ theme })}
                  hint="“Sistema” acompanha o modo claro ou escuro do seu aparelho."
                />
                <OptionGroup
                  legend="Cor de destaque"
                  name="accent"
                  value={prefs.accent}
                  options={accentOptions}
                  onChange={(accent) => updatePreferences({ accent })}
                />
              </div>
            </section>

            <section aria-labelledby="sec-layout">
              <h3 id="sec-layout" className={sectionTitle}>
                Layout
              </h3>
              <div className="mt-4 space-y-5">
                <OptionGroup
                  legend="Largura do conteúdo"
                  name="width"
                  value={prefs.width}
                  options={WIDTHS}
                  onChange={(width) => updatePreferences({ width })}
                />
                <OptionGroup
                  legend="Espaçamento"
                  name="density"
                  value={prefs.density}
                  options={DENSITIES}
                  onChange={(density) => updatePreferences({ density })}
                />
                <OptionGroup
                  legend="Projetos"
                  name="projects"
                  value={prefs.projects}
                  options={PROJECT_LAYOUTS}
                  columns={2}
                  onChange={(projects) => updatePreferences({ projects })}
                  hint="Veja o efeito na página de projetos."
                />
              </div>
            </section>

            <section aria-labelledby="sec-leitura">
              <h3 id="sec-leitura" className={sectionTitle}>
                Leitura
              </h3>
              <div className="mt-4">
                <OptionGroup
                  legend="Tamanho do texto"
                  name="text"
                  value={prefs.text}
                  options={TEXT_SIZES}
                  onChange={(text) => updatePreferences({ text })}
                />
              </div>
            </section>

            <section aria-labelledby="sec-efeitos">
              <h3 id="sec-efeitos" className={sectionTitle}>
                Efeitos
              </h3>
              <div className="mt-4 space-y-5">
                <OptionGroup
                  legend="Efeitos visuais"
                  name="effects"
                  value={prefs.effects}
                  options={EFFECTS}
                  columns={2}
                  onChange={(effects) => updatePreferences({ effects })}
                  hint="“Simples” remove o brilho de fundo e o desfoque dos cartões."
                />
                <OptionGroup
                  legend="Animações"
                  name="motion"
                  value={prefs.motion}
                  options={MOTIONS}
                  columns={2}
                  onChange={(motion) => updatePreferences({ motion })}
                />
              </div>
            </section>
          </div>

          <div className="border-t border-border px-6 py-4">
            <button
              type="button"
              onClick={resetPreferences}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-accent-primary"
            >
              Restaurar padrões
            </button>
            <p className="mt-3 text-xs text-muted">
              Suas escolhas ficam salvas apenas neste navegador.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}