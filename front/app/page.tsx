export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 px-6 py-16">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
        Teste do design system
      </p>

      <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">
        Olá, eu sou o <span className="text-gradient">Luis Felipe</span>
      </h1>

      <p className="max-w-xl text-lg text-muted">
        Esta página só confirma que cores, fontes e o fundo aurora estão
        funcionando nos modos claro e escuro.
      </p>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-display text-xl font-bold">Cartão de vidro</h2>
        <p className="mt-2 text-muted">
          O fundo aparece suavemente por trás deste cartão.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#"
            className="bg-accent-gradient rounded-full px-5 py-2.5 font-semibold text-on-accent"
          >
            Botão principal
          </a>
          <a
            href="#"
            className="rounded-full border border-border px-5 py-2.5 font-semibold text-accent-violet"
          >
            Botão secundário
          </a>
        </div>
      </div>
    </main>
  );
}