import { useIframeThemePatch } from "@/hooks/useIframeThemePatch";
import { Loader } from "lucide-react";
import Head from "next/head";
import { useState } from "react";

export default function Page() {
  const [iframeEl, setIframeEl] = useState<HTMLIFrameElement | null>(null);

  const { loading } = useIframeThemePatch(iframeEl);

  return (
    <>
      <Head>
        <title>DateMode | AI 기반 데이트 코스 추천 서비스 - 황현주</title>
        <meta
          name="description"
          content="DateMode는 사용자의 조건을 기반으로 AI가 맞춤형 데이트 코스를 생성하고 지도 기반으로 실제 방문 가능한 장소를 확인할 수 있도록 도와주는 웹 서비스입니다."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/thumbnail.png" />
        <meta
          property="og:title"
          content="DateMode | AI 기반 데이트 코스 추천 서비스 - 황현주"
        />
        <meta
          property="og:description"
          content="DateMode는 사용자의 조건을 기반으로 AI가 맞춤형 데이트 코스를 생성하고 지도 기반으로 실제 방문 가능한 장소를 확인할 수 있도록 도와주는 웹 서비스입니다."
        />
      </Head>
      <div className="h-screen m-0 mb-10">
        {loading && (
          <div className="flex justify-center items-center h-4/5 animate-spin [animation-duration:1.5s]">
            <Loader size={40} />
          </div>
        )}
        <iframe
          ref={setIframeEl}
          src="/notion/datemode/index.html"
          className="w-full h-full border-0"
          style={{ visibility: loading ? "hidden" : "visible" }}
        />
      </div>
    </>
  );
}
