import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "A Escola | Mega10 Formação Profissional",
  description:
    "Conheça a história, missão e proposta de formação profissional da Mega10.",
};

export default function SchoolPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="A Escola"
          title="Formação profissional com foco no futuro do aluno."
          description="A Mega10 atua na formação de jovens e adultos, oferecendo cursos profissionalizantes, orientação e apoio para quem busca novas oportunidades."
        />

        <section className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="text-sm font-black uppercase tracking-[0.25em] text-blue-700">
                Nossa história
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                Desde 2006 ajudando pessoas a se prepararem melhor.
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-9 text-slate-600">
              <p>
                A Mega10 nasceu com o objetivo de oferecer formação
                profissional acessível, prática e conectada com as necessidades
                do mercado.
              </p>

              <p>
                A escola trabalha com cursos livres, profissionalizantes e
                desenvolvimento pessoal, ajudando o aluno a construir mais
                confiança, melhorar sua preparação e encontrar novos caminhos.
              </p>

              <p>
                Mais do que ensinar conteúdos, a proposta é orientar o aluno
                para que ele entenda suas possibilidades e desenvolva uma visão
                mais clara sobre carreira e futuro.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Missão",
                  text: "Preparar alunos para o mercado com cursos práticos, orientação e atendimento próximo.",
                },
                {
                  title: "Visão",
                  text: "Ser referência em formação profissional e desenvolvimento de carreiras na região.",
                },
                {
                  title: "Valores",
                  text: "Compromisso, respeito, educação, oportunidade e desenvolvimento humano.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <h3 className="text-2xl font-black text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactSection
          title="Quer conhecer melhor a Mega10?"
          description="Fale com a equipe, tire suas dúvidas e descubra qual curso pode fazer sentido para o seu momento."
        />
      </main>

      <SiteFooter />
    </>
  );
}
