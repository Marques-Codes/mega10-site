import Link from "next/link";

const navItems = [
  { label: "Início", href: "/" },
  { label: "A Escola", href: "/a-escola" },
  { label: "Cursos", href: "/cursos" },
  { label: "Projeto Carreira", href: "/projeto-carreira" },
  { label: "Contato", href: "/contato" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 text-sm font-black text-white shadow-sm">
            M10
          </div>

          <div className="leading-tight">
            <strong className="block text-lg font-black tracking-tight text-slate-950">
              Mega10
            </strong>
            <span className="text-xs font-medium text-slate-500">
              Formação Profissional
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contato"
          className="rounded-full bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-300"
        >
          Fale conosco
        </Link>
      </div>
    </header>
  );
}
