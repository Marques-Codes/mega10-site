import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2563eb_0,transparent_32%),radial-gradient(circle_at_bottom_right,#facc15_0,transparent_28%)] opacity-40" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-yellow-200 backdrop-blur">
            Cursos profissionalizantes em Arapongas
          </div>

          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">
            Prepare-se para o mercado com uma formação de verdade.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            A Mega10 ajuda jovens e adultos a desenvolverem habilidades
            profissionais, escolherem novos caminhos e conquistarem mais
            oportunidades.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#cursos"
              className="rounded-full bg-yellow-400 px-7 py-4 text-center text-sm font-black text-slate-950 shadow-lg shadow-yellow-400/20 transition hover:-translate-y-1 hover:bg-yellow-300"
            >
              Conhecer cursos
            </Link>

            <Link
              href="#contato"
              className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
            >
              Falar com a escola
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-yellow-300/30 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-blue-500/30 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] bg-white p-6">
              <div className="rounded-[1.25rem] bg-slate-100 p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-700 px-4 py-2 text-xs font-black uppercase tracking-wide text-white">
                    Mega10
                  </span>
                  <span className="text-sm font-bold text-slate-500">
                    Desde 2006
                  </span>
                </div>

                <div className="mt-12">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                    Formação profissional
                  </p>

                  <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
                    Aprenda. Evolua. Conquiste.
                  </h2>

                  <p className="mt-5 text-base leading-7 text-slate-600">
                    Cursos, orientação e preparação para quem quer dar o próximo
                    passo na carreira.
                  </p>
                </div>

                <div className="mt-10 grid gap-3">
                  {[
                    "Cursos livres e profissionalizantes",
                    "Orientação para carreira",
                    "Preparação para oportunidades",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"
                    >
                      <div className="h-3 w-3 rounded-full bg-yellow-400" />
                      <span className="text-sm font-bold text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
