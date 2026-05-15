import { ContactSection } from "@/components/contact-section";
import { CourseExplorer } from "@/components/course-explorer";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Cursos | Mega10 Formação Profissional",
  description:
    "Conheça todos os cursos profissionalizantes da Mega10 em Arapongas.",
};

export default function CoursesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Cursos Mega10"
          title="Conheça todos os cursos disponíveis."
          description="Busque por área, escolha uma categoria e veja detalhes como conteúdos, duração e carga horária."
        />

        <CourseExplorer enableFilters />

        <ContactSection
          title="Encontrou um curso interessante?"
          description="Fale com a equipe da Mega10 para tirar dúvidas sobre matrícula, horários, duração e disponibilidade."
        />
      </main>

      <SiteFooter />
    </>
  );
}
