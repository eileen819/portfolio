import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    url: "/projects/datemode",
    image: "/images/projects/dateMode_image.png",
    title: "🗺️ DateMode",
    meta: "Next.js · AI Recommendation",
    description:
      "사용자 조건에 맞는 데이트 코스를 AI로 생성하고, 실제 장소 검증과 지도 시각화를 연결한 추천 서비스입니다.",
    tags: ["Next.js", "Supabase", "Gemini", "Kakao Maps"],
    links: {
      gitHub: "https://github.com/eileen819/datemode",
      demo: "https://datemode.vercel.app/",
    },
  },
  {
    id: 2,
    url: "/projects/twircle",
    image: "/images/projects/twircle_image.png",
    title: "🌐 Twircle",
    meta: "React · Realtime SNS",
    description:
      "실시간 댓글, 좋아요, 알림 기능을 구현하며 사용자 간 상호작용 흐름을 설계한 SNS 서비스입니다.",
    tags: ["React", "TypeScript", "Firebase"],
    links: {
      gitHub: "https://github.com/eileen819/twircle",
      demo: "https://twircle.vercel.app",
    },
  },
  {
    id: 3,
    url: "/projects/newflix",
    image: "/images/projects/newflix_image.png",
    title: "🎬 Newflix",
    meta: "React · Media Platform",
    description:
      "TMDB API를 기반으로 영화 · TV 정보를 탐색하고, 모달 인터랙션과 애니메이션으로 몰입감 있는 UI를 구현한 서비스입니다.",
    tags: ["React", "TypeScript", "TanStack Query", "Framer Motion"],
    links: {
      gitHub: "https://github.com/eileen819/newflix",
      demo: "https://newflix-eileen.vercel.app/",
    },
  },
  {
    id: 4,
    url: "/projects/dnd",
    image: "/images/projects/dnd_image.png",
    title: "📋 DnD To-Do List",
    meta: "React · Productivity Board",
    description:
      "드래그 앤 드롭 기반으로 태스크 이동과 상태 관리를 구현한 Kanban 스타일 일정 관리 앱입니다.",
    tags: ["React", "TypeScript", "@hello-pangea/dnd", "Recoil"],
    links: {
      gitHub: "https://github.com/eileen819/dnd-todo",
      demo: "https://eileen819.github.io/dnd-todo/",
    },
  },
  {
    id: 5,
    url: "/projects/coin-list",
    image: "/images/projects/coinlist_image.png",
    title: "📈 Coin List",
    meta: "React · Data Dashboard",
    description:
      "실시간 암호화폐 시세를 조회하고 서버 상태 관리와 UI 흐름을 함께 다룬 데이터 조회 서비스입니다.",
    tags: ["React", "TypeScript", "TanStack Query", "Recoil"],
    links: {
      gitHub: "https://github.com/eileen819/coin-list",
      demo: "https://eileen819.github.io/coin-list/",
    },
  },
  {
    id: 6,
    url: "/projects/moment-app",
    image: "/images/projects/momentApp_image.png",
    title: "📝 Moment App",
    meta: "Vanilla JS · Productivity App",
    description:
      "할 일 관리와 D-Day, 명언, 날씨 기능을 결합해 일상 기록 경험을 확장한 바닐라 JS 기반 앱입니다.",
    tags: ["HTML", "CSS", "JavaScript"],
    links: {
      gitHub: "https://github.com/eileen819/moment-app",
      demo: "https://moment-of-today.netlify.app/",
    },
  },
];

export default function Projects() {
  const router = useRouter();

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
            onClick={() => router.push(p.url)}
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
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="
                      rounded-full border border-zinc-200 bg-zinc-50
                      px-3 py-1 text-sm font-medium text-zinc-700
                      dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-2 pt-5">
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
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
