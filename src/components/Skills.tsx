import { CodeXml, Database, PencilRuler, Server } from "lucide-react";

const techCards = [
  {
    title: "Core",
    subtitle: "Frontend Framework",
    icon: CodeXml,
    skills: ["React", "Next.js", "TypeScript"],
    description: "서비스 UI와 렌더링 구조를 구현합니다.",
  },
  {
    title: "State / Data",
    subtitle: "Server State & BaaS",
    icon: Database,
    skills: ["TanStack Query", "Supabase", "Firebase"],
    description: "데이터 흐름과 서버 상태를 설계하고 관리합니다.",
  },
  {
    title: "UI",
    subtitle: "Styling & Motion",
    icon: PencilRuler,
    skills: ["Tailwind CSS", "Sass", "Framer Motion"],
    description: "스타일링과 인터랙션을 통해 사용자 경험을 다듬습니다.",
  },
  {
    title: "Infrastructure",
    subtitle: "Deploy & Validation",
    icon: Server,
    skills: ["Vercel", "Zod"],
    description: "배포 환경과 입력 검증 구조를 구성합니다.",
  },
];

export default function TechStackSection() {
  return (
    <section id="skills" className="mb-10 scroll-mt-16 pt-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Tech Stack
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          프로젝트를 구현하며 실제로 사용한 기술들입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {techCards.map(
          ({ title, subtitle, icon: Icon, skills, description }) => (
            <article
              key={title}
              className="
              group relative overflow-hidden rounded-2xl
              border border-zinc-200 bg-white
              dark:border-zinc-800 dark:bg-zinc-900
              p-6 shadow-sm transition-all duration-300
              hover:-translate-y-1 hover:border-zinc-300 dark:hover:border-zinc-700
              hover:shadow-lg
            "
            >
              <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-zinc-900 via-zinc-500 to-transparent dark:from-zinc-200 dark:via-zinc-400" />

              <div className="absolute inset-0 bg-linear-to-br from-zinc-50/70 via-white to-zinc-100/40 dark:from-zinc-900/40 dark:via-zinc-900 dark:to-zinc-800/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative flex h-full flex-col">
                <div className="mb-5 flex items-start gap-4">
                  <div
                    className="
                    flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl
                    border border-zinc-200 bg-zinc-100 text-zinc-700
                    dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300
                    transition-all duration-300
                    group-hover:scale-105
                    group-hover:bg-zinc-900 group-hover:text-white
                    dark:group-hover:bg-zinc-100 dark:group-hover:text-zinc-900
                  "
                  >
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      {subtitle}
                    </p>
                  </div>
                </div>

                <div className="mb-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                      rounded-full border border-zinc-200 bg-zinc-50
                      dark:border-zinc-700 dark:bg-zinc-800
                      px-3 py-1 text-sm font-medium
                      text-zinc-700 dark:text-zinc-300
                      transition-colors duration-300
                      group-hover:bg-white dark:group-hover:bg-zinc-700
                    "
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="mt-auto text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  {description}
                </p>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
