import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Projeto Carreira | Mega10 Formação Profissional",
  description:
    "Conheça o Projeto Carreira da Mega10, com orientação e preparação para o mercado de trabalho.",
};

export default function CareerPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Projeto Carreira"
          title="Orientação para quem quer dar o próximo passo."
          description="O Projeto Carreira ajuda o aluno a se preparar melhor, desenvolver postura profissional e buscar oportunidades com mais confiança."
        />

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <span className="text-sm font-black uppercase tracking-[0.25em] text-blue-700">
                Como funciona
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                Mais do que fazer um curso, o aluno precisa enxergar um caminho.
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                A proposta é apoiar o aluno na escolha do curso, no
                desenvolvimento de habilidades profissionais e na preparação
                para entrevistas, atendimento, comunicação e postura no ambiente
                de trabalho.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "1. Orientação",
                  text: "Entendimento do perfil, objetivos e interesses do aluno.",
                },
                {
                  title: "2. Preparação",
                  text: "Desenvolvimento de postura, comunicação e habilidades profissionais.",
                },
                {
                  title: "3. Oportunidade",
                  text: "Apoio para o aluno se sentir mais preparado para buscar seu espaço.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8"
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

        <section className="bg-slate-950 py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="text-sm font-black uppercase tracking-[0.25em] text-yellow-300">
                Para quem é
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
                Ideal para quem quer começar, mudar ou evoluir.
              </h2>
            </div>

            <div className="grid gap-4">
              {[
                "Jovens em busca do primeiro emprego",
                "Adultos buscando recolocação",
                "Pessoas que querem aprender uma nova área",
                "Alunos que desejam mais confiança profissional",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/10 p-5 font-bold text-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection
          title="Quer saber como o Projeto Carreira pode ajudar?"
          description="Entre em contato com a Mega10 e converse com a equipe sobre cursos, orientação e próximos passos."
        />
      </main>

      <SiteFooter />
    </>
  );
}
