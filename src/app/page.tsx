import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-1 flex-col items-center justify-center gap-8 px-6 py-20 text-center">
        {/* Background glow effect */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-bb-blue/10 blur-3xl" />
          <div className="absolute right-1/4 top-1/3 h-48 w-48 rounded-full bg-bb-green/8 blur-3xl" />
        </div>

        <div className="relative space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-bb-green/30 bg-bb-green/10 px-4 py-1.5 text-sm text-bb-green">
            <span className="bb-live-dot" />
            Jogos ao vivo agora
          </div>

          <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="bb-gradient bg-clip-text text-transparent">
              BrasilBet
            </span>{" "}
            <span className="text-foreground">AI</span>
          </h1>

          <p className="mx-auto max-w-lg text-lg text-muted-foreground">
            Acompanhe o Brasileirao, Copa do Brasil e Libertadores.
            Use IA para gerar apostas inteligentes e compita no ranking para ganhar PIX.
          </p>
        </div>

        <div className="relative flex gap-4">
          <Link
            href="/signup"
            className="inline-flex h-12 items-center justify-center rounded-lg bb-gradient px-8 text-sm font-semibold text-white transition-all hover:opacity-90 bb-glow-blue"
          >
            Comecar gratis
          </Link>
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-8 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Entrar
          </Link>
        </div>

        {/* Stats */}
        <div className="relative flex flex-wrap items-center justify-center gap-8 text-sm">
          <div className="flex flex-col items-center gap-1">
            <span className="font-heading text-3xl font-bold text-bb-blue">75%</span>
            <span className="text-muted-foreground">Acerto da IA</span>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="flex flex-col items-center gap-1">
            <span className="font-heading text-3xl font-bold text-bb-gold">R$1.000</span>
            <span className="text-muted-foreground">Premio semanal</span>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="flex flex-col items-center gap-1">
            <span className="font-heading text-3xl font-bold text-bb-green">5</span>
            <span className="text-muted-foreground">Ligas cobertas</span>
          </div>
        </div>

        {/* Leagues */}
        <div className="relative flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
          <span className="rounded-full border border-border px-3 py-1">Brasileirao Serie A</span>
          <span className="rounded-full border border-border px-3 py-1">Brasileirao Serie B</span>
          <span className="rounded-full border border-border px-3 py-1">Copa do Brasil</span>
          <span className="rounded-full border border-border px-3 py-1">Libertadores</span>
          <span className="rounded-full border border-bb-purple/30 bg-bb-purple/10 px-3 py-1 text-bb-purple-light">Copa do Mundo 2026</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground">
        BrasilBet AI — Apostas inteligentes com inteligencia artificial
      </footer>
    </div>
  );
}
