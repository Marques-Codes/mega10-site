import type { Course } from "@/data/courses";

export function CourseCard({ title, description, category }: Course) {
  return (
    <article className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/80">
      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-blue-700">
        {category}
      </span>

      <h3 className="mt-6 text-2xl font-black tracking-tight text-slate-950">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">{description}</p>

      <div className="mt-7 text-sm font-black text-blue-700 transition group-hover:translate-x-1">
        Tenho interesse →
      </div>
    </article>
  );
}
