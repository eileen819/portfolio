/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import { Project, projects } from "@/data/projects";
import Modal from "./Modal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="mb-10 scroll-mt-16 pt-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Projects
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          문제를 정의하고 사용자 경험을 고려해 구현한 프로젝트입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.id}
            onClick={() => {
              setSelectedProject(p);
            }}
            className="
              group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl
              border border-zinc-200 bg-white shadow-sm
              transition-all duration-300
              hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg
              dark:border-zinc-800 dark:bg-zinc-900
              dark:hover:border-zinc-700
            "
          >
            <div className="absolute inset-x-0 top-0 z-10 h-0.5 bg-linear-to-r from-zinc-900 via-zinc-500 to-transparent dark:from-zinc-200 dark:via-zinc-400" />

            <div className="relative shrink-0 overflow-hidden border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <Image
                src={p.image}
                alt={`${p.title} 프로젝트 이미지`}
                width={1200}
                height={800}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20 dark:group-hover:bg-black/30" />
              <div
                className="
                  absolute right-4 top-4 rounded-full border border-white/40
                  bg-white/80 px-3 py-1 text-xs font-medium text-zinc-800
                  opacity-0 backdrop-blur-sm transition duration-300
                  group-hover:opacity-100
                  dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-100
                "
              >
                상세보기
              </div>
            </div>

            <div className="flex min-h-65 flex-1 flex-col p-5">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {p.meta}
              </p>

              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {p.title}
              </h3>

              <p className="line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      rounded-full border border-zinc-200 bg-zinc-50
                      px-3 py-1 text-sm font-medium text-zinc-700
                      dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-2 pt-5">
                {p.links.gitHub && (
                  <Link
                    href={p.links.gitHub}
                    target="_blank"
                    className="
                    inline-flex items-center gap-1 rounded-full border border-zinc-200
                    bg-white px-3 py-2 text-sm font-medium text-zinc-700
                    transition-colors duration-200 hover:bg-zinc-100
                    dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300
                    dark:hover:bg-zinc-800
                  "
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={16} />
                    GitHub
                  </Link>
                )}

                {p.links.demo && (
                  <Link
                    href={p.links.demo}
                    target="_blank"
                    className="
                    inline-flex items-center gap-1 rounded-full
                    bg-zinc-900 px-3 py-2 text-sm font-medium text-white
                    transition-colors duration-200 hover:bg-zinc-700
                    dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300
                  "
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ArrowUpRight size={16} />
                    Demo
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        selectedProject={selectedProject}
        resetSelectedProject={() => setSelectedProject(null)}
      />
    </section>
  );
}
