import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
        <div>
          <strong className="text-xl font-black">{siteConfig.name}</strong>
          <p className="mt-2 text-sm text-slate-400">
            Formação profissional • {siteConfig.city}
          </p>
        </div>

        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Mega10. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
