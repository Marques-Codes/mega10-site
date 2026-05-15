"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { courses } from "@/data/courses";

type CourseExplorerProps = {
  featuredOnly?: boolean;
  showViewAllButton?: boolean;
  enableFilters?: boolean;
};

export function CourseExplorer({
  featuredOnly = false,
  showViewAllButton = false,
  enableFilters = false,
}: CourseExplorerProps) {
  const baseCourses = useMemo(() => {
    if (featuredOnly) {
      return courses.filter((course) => course.featured).slice(0, 6);
    }

    return courses;
  }, [featuredOnly]);

  const categories = useMemo(() => {
    return ["Todos", ...Array.from(new Set(baseCourses.map((course) => course.category)))];
  }, [baseCourses]);

  const [selectedSlug, setSelectedSlug] = useState(baseCourses[0]?.slug ?? "");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const visibleCourses = useMemo(() => {
    return baseCourses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase()) ||
        course.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "Todos" || course.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [baseCourses, search, selectedCategory]);

  const selectedCourse = useMemo(() => {
    return (
      visibleCourses.find((course) => course.slug === selectedSlug) ??
      visibleCourses[0]
    );
  }, [selectedSlug, visibleCourses]);

  return (
    <section id="cursos" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="text-sm font-black uppercase tracking-[0.25em] text-blue-700">
              Cursos
            </span>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
              Escolha um curso e veja o que você vai aprender.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Conheça as opções de formação da Mega10. Selecione um curso para
              visualizar conteúdo, duração e carga horária.
            </p>
          </div>

          {showViewAllButton && (
            <Link
              href="/cursos"
              className="inline-flex w-fit rounded-full bg-blue-700 px-7 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Ver todos os cursos
            </Link>
          )}
        </div>

        {enableFilters && (
          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar curso por nome, área ou palavra-chave..."
                className="h-14 rounded-2xl border border-slate-200 bg-slate-50 px-5 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
              />

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const isActive = category === selectedCategory;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={[
                        "rounded-full px-4 py-3 text-xs font-black transition",
                        isActive
                          ? "bg-blue-700 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                      ].join(" ")}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-500">
              {visibleCourses.length} curso(s) encontrado(s)
            </p>
          </div>
        )}

        {visibleCourses.length === 0 ? (
          <div className="mt-12 rounded-[2rem] border border-slate-200 bg-white p-10 text-center">
            <h3 className="text-2xl font-black text-slate-950">
              Nenhum curso encontrado
            </h3>

            <p className="mt-3 text-slate-600">
              Tente buscar por outro nome ou escolha outra categoria.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid content-start gap-3 sm:grid-cols-2">
              {visibleCourses.map((course) => {
                const isActive = course.slug === selectedCourse.slug;

                return (
                  <button
                    key={course.slug}
                    type="button"
                    onClick={() => setSelectedSlug(course.slug)}
                    className={[
                      "rounded-3xl border p-5 text-left transition",
                      isActive
                        ? "border-blue-700 bg-blue-700 text-white shadow-xl shadow-blue-700/20"
                        : "border-slate-200 bg-white text-slate-950 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/80",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide",
                        isActive
                          ? "bg-white/15 text-yellow-200"
                          : "bg-blue-50 text-blue-700",
                      ].join(" ")}
                    >
                      {course.category}
                    </span>

                    <h3 className="mt-5 text-xl font-black tracking-tight">
                      {course.title}
                    </h3>

                    <p
                      className={[
                        "mt-3 line-clamp-2 text-sm leading-6",
                        isActive ? "text-blue-50" : "text-slate-600",
                      ].join(" ")}
                    >
                      {course.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-200/80">
              <div className="relative bg-slate-950 p-8 text-white md:p-10">
                <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-blue-500/30 blur-3xl" />
                <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-yellow-300/20 blur-3xl" />

                <div className="relative">
                  <span className="rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-slate-950">
                    {selectedCourse.category}
                  </span>

                  <h3 className="mt-6 text-4xl font-black tracking-tight md:text-5xl">
                    {selectedCourse.title}
                  </h3>

                  <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                    {selectedCourse.description}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                      <span className="text-sm font-bold text-slate-300">
                        Duração
                      </span>
                      <strong className="mt-2 block text-2xl font-black">
                        {selectedCourse.durationMonths} meses
                      </strong>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                      <span className="text-sm font-bold text-slate-300">
                        Carga horária
                      </span>
                      <strong className="mt-2 block text-2xl font-black">
                        {selectedCourse.durationHours} horas
                      </strong>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                      <span className="text-sm font-bold text-slate-300">
                        Formato
                      </span>
                      <strong className="mt-2 block text-2xl font-black">
                        Presencial
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <div className="rounded-3xl bg-blue-50 p-6">
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                    Destaque do curso
                  </p>

                  <p className="mt-3 text-xl font-black text-slate-950">
                    {selectedCourse.highlight}
                  </p>
                </div>

                <div className="mt-8">
                  <h4 className="text-2xl font-black tracking-tight text-slate-950">
                    O que você vai aprender
                  </h4>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {selectedCourse.modules.map((module) => (
                      <div
                        key={module}
                        className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-yellow-400" />
                        <span className="text-sm font-bold leading-6 text-slate-700">
                          {module}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#contato"
                    className="rounded-full bg-blue-700 px-7 py-4 text-center text-sm font-black text-white transition hover:-translate-y-1 hover:bg-blue-800"
                  >
                    Tenho interesse nesse curso
                  </a>

                  <a
                    href="#contato"
                    className="rounded-full border border-slate-200 bg-white px-7 py-4 text-center text-sm font-black text-slate-950 transition hover:-translate-y-1 hover:bg-slate-50"
                  >
                    Tirar dúvidas
                  </a>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
