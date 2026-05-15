type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <span className="text-sm font-black uppercase tracking-[0.25em] text-yellow-300">
          {eyebrow}
        </span>

        <h1 className="mt-5 max-w-5xl text-5xl font-black tracking-tight md:text-7xl">
          {title}
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
          {description}
        </p>
      </div>
    </section>
  );
}
