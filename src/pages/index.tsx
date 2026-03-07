import About from "@/components/About";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>황현주 | Frontend Developer</title>
        <meta
          name="description"
          content="React와 Next.js 기반으로 SNS, OTT, AI 추천 서비스를 구현한 프론트엔드 개발자 황현주의 포트폴리오입니다. 인증, 상태 관리, 실시간 데이터 처리 등 실제 서비스 기능을 개발했습니다."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/thumbnail.png" />
        <meta property="og:title" content="황현주 | Frontend Developer" />
        <meta
          property="og:description"
          content="React와 Next.js 기반으로 SNS, OTT, AI 추천 서비스를 구현한 프론트엔드 개발자 황현주의 포트폴리오입니다. 인증, 상태 관리, 실시간 데이터 처리 등 실제 서비스 기능을 개발했습니다."
        />
      </Head>
      <div>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </>
  );
}
