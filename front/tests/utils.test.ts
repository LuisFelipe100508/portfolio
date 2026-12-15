import { describe, expect, it } from "vitest";

import { isActive } from "@/lib/utils";

describe("isActive", () => {
  it("marca a página exata como ativa", () => {
    expect(isActive("/projetos", "/projetos")).toBe(true);
  });

  it("marca as subpáginas como ativas", () => {
    expect(isActive("/projetos/meu-projeto", "/projetos")).toBe(true);
  });

  it("não confunde endereços que só começam parecido", () => {
    expect(isActive("/projetos-antigos", "/projetos")).toBe(false);
  });

  it("a home só é ativa na raiz", () => {
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/sobre", "/")).toBe(false);
  });
});