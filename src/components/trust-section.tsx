const items = [
  {
    title: "Desde 2006",
    description: "Experiência formando alunos e acompanhando trajetórias.",
  },
  {
    title: "Cursos práticos",
    description: "Conteúdos voltados para o dia a dia profissional.",
  },
  {
    title: "Projeto carreira",
    description: "Orientação para desenvolvimento e novas oportunidades.",
  },
  {
    title: "Atendimento próximo",
    description: "Ajuda para escolher o curso ideal para cada objetivo.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-5 md:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70"
            >
              <h3 className="text-xl font-black text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
