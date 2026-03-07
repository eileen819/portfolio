import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 pt-6 md:flex md:items-center md:justify-between md:gap-8"
    >
      <div
        className="
          mx-auto mb-5 h-48 w-48 shrink-0 overflow-hidden rounded-full
          border border-zinc-200 bg-white
          dark:border-zinc-800 dark:bg-zinc-900
          md:mx-0 md:mb-0 md:h-64 md:w-64
        "
      >
        <Image
          src="/images/avatar.png"
          alt="황현주 프로필 이미지"
          loading="eager"
          width={350}
          height={350}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="text-center md:text-right">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
          황현주
        </h1>
        <p className="mb-4 text-xl text-zinc-600 dark:text-zinc-400">
          프론트엔드 개발자
        </p>
        <p className="leading-7 text-zinc-700 dark:text-zinc-300">
          사용자 경험을 중심으로 데이터 흐름과 인터랙션을 설계하는 프론트엔드
          개발자입니다.
          <br /> React와 Next.js 기반으로 SNS, OTT, AI 추천 서비스를 구현하며
          인증, 상태 관리, 실시간 데이터 처리, 외부 API 연동 등 실제 서비스
          기능을 개발했습니다.
          <br /> 구조적인 문제 해결과 완성도 높은 웹 경험을 만드는 것을 목표로
          합니다.
        </p>
      </div>
    </section>
  );
}
