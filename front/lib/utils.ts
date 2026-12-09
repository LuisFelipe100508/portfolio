// Diz se um link de navegação corresponde à página atual.
// "/projetos" fica ativo em "/projetos" e também em "/projetos/algum-slug".
export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}