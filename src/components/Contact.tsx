import { Github, Mail } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="mb-16 scroll-mt-16 pt-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Contact
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          협업 및 채용 관련 문의는 언제든지 연락 주세요.
        </p>
      </div>

      <div className="flex max-w-md flex-col gap-4">
        <Link
          href="https://github.com/eileen819"
          target="_blank"
          className="
            group flex items-center justify-between rounded-2xl
            border border-zinc-200 bg-white px-4 py-4
            text-sm font-medium text-zinc-700 shadow-sm
            transition-all duration-300
            hover:-translate-y-1 hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-lg
            dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300
            dark:hover:border-zinc-700 dark:hover:bg-zinc-800
          "
        >
          <div className="flex items-center gap-3">
            <Github size={20} />
            <div className="flex flex-col">
              <span>GitHub</span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                @eileen819
              </span>
            </div>
          </div>

          <span className="text-zinc-400 transition-colors group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300">
            →
          </span>
        </Link>

        <Link
          href="mailto:eileen.hj.88@gmail.com"
          className="
            group flex items-center justify-between rounded-2xl
            border border-zinc-200 bg-white px-4 py-4
            text-sm font-medium text-zinc-700 shadow-sm
            transition-all duration-300
            hover:-translate-y-1 hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-lg
            dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300
            dark:hover:border-zinc-700 dark:hover:bg-zinc-800
          "
        >
          <div className="flex items-center gap-3">
            <Mail size={20} />
            <div className="flex flex-col">
              <span>E-mail</span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                eileen.hj.88@gmail.com
              </span>
            </div>
          </div>

          <span className="text-zinc-400 transition-colors group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
