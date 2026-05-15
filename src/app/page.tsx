import { ContactSection } from "@/components/contact-section";
import { CourseExplorer } from "@/components/course-explorer";
import { HeroSection } from "@/components/hero-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrustSection } from "@/components/trust-section";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HeroSection />

        <TrustSection />

        <CourseExplorer featuredOnly showViewAllButton />

        <section id="carreira" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="text-sm font-black uppercase tracking-[0.25em] text-blue-700">
                Projeto Carreira
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                Mais que cursos: orientação para o futuro.
              </h2>
            </div>

            <div className="rounded-[2rem] bg-slate-950 p-8 text-white md:p-10">
              <p className="text-xl leading-9 text-slate-200">
                A Mega10 pode ajudar o aluno a entender seus objetivos,
                desenvolver habilidades profissionais e se preparar melhor para
                oportunidades no mercado de trabalho.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {["Orientação", "Preparação", "Oportunidade"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center font-black"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <SiteFooter />
    </>
  );
}
