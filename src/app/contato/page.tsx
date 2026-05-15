import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Contato | Mega10 Formação Profissional",
  description:
    "Entre em contato com a Mega10 para tirar dúvidas sobre cursos e matrículas.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          eyebrow="Contato"
          title="Fale com a Mega10."
          description="Tire dúvidas sobre cursos, horários, matrícula e escolha o melhor caminho para começar sua formação."
        />

        <ContactSection
          title="Estamos prontos para atender você."
          description="Use o WhatsApp, telefone ou visite a escola para conversar sobre os cursos disponíveis."
        />
      </main>

      <SiteFooter />
    </>
  );
}
