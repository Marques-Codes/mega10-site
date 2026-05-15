type ContactSectionProps = {
  title?: string;
  description?: string;
};

export function ContactSection({
  title = "Quer descobrir qual curso combina com você?",
  description = "Entre em contato com a escola, tire suas dúvidas e receba orientação para escolher o melhor caminho.",
}: ContactSectionProps) {
  return (
    <section id="contato" className="bg-blue-700 py-24 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="text-sm font-black uppercase tracking-[0.25em] text-yellow-300">
          Fale com a Mega10
        </span>

        <h2 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">
          {title}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
          {description}
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#"
            className="rounded-full bg-yellow-400 px-8 py-4 text-sm font-black text-slate-950 shadow-lg shadow-blue-950/20 transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            Adicionar link do WhatsApp
          </a>

          <a
            href="tel:+554332528080"
            className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
          >
            Ligar para a escola
          </a>
        </div>

        <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
            <strong className="block text-lg font-black">Telefone</strong>
            <p className="mt-2 text-sm text-blue-100">(43) 3252-8080</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
            <strong className="block text-lg font-black">Cidade</strong>
            <p className="mt-2 text-sm text-blue-100">Arapongas - PR</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
            <strong className="block text-lg font-black">Atendimento</strong>
            <p className="mt-2 text-sm text-blue-100">
              Fale com a equipe e tire suas dúvidas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
