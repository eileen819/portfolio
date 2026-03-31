import { Project } from "@/data/projects";
import { ArrowUpRight, Github, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Modal({
  selectedProject,
  resetSelectedProject,
}: {
  selectedProject: Project | null;
  resetSelectedProject: () => void;
}) {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);
  const [currentScreenshotIndex, setCurrentScreenshotIndex] = useState(0);

  // 모달 닫기 핸들러
  const closeModal = () => {
    resetSelectedProject();
    setSelectedTabIndex(0);
    setCurrentScreenshotIndex(0);
  };

  // 탭 변경 시 스크린샷 인덱스 초기화
  const handleTabChange = (index: number) => {
    setSelectedTabIndex(index);
    setCurrentScreenshotIndex(0);
  };

  // 스크린샷 네비게이션
  const hasTabs = selectedProject?.details && "tabs" in selectedProject.details;
  const currentTab = hasTabs
    ? selectedProject?.details?.tabs?.[selectedTabIndex]
    : null;
  const screenshots = currentTab?.screenshot || [];

  return (
    <>
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="overflow-hidden max-h-[90vh] w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 상단 헤더 */}
            <div className="shrink-0 flex items-start justify-between border-b border-zinc-200 bg-white/95 p-5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95">
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {selectedProject.title}
                </h2>
                <div className="flex flex-wrap gap-1">
                  {selectedProject.tags?.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="
                        rounded-full border border-zinc-200 bg-zinc-50
                        px-2.5 py-1 text-xs font-medium text-zinc-700
                        dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300
                      "
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={closeModal}
                className="rounded-full p-2 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                aria-label="Close modal"
              >
                <X size={20} className="text-zinc-600 dark:text-zinc-400" />
              </button>
            </div>

            {/* 콘텐츠 */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* 탭 또는 상세 정보 */}
              {hasTabs && selectedProject?.details?.tabs && (
                <div>
                  {/* 탭 네비게이션 - Pill 버튼 스타일 */}
                  <div className="mb-6">
                    <div className="inline-flex gap-2 rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
                      {selectedProject?.details.tabs.map((tab, index) => (
                        <button
                          key={index}
                          onClick={() => handleTabChange(index)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                            selectedTabIndex === index
                              ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-900 dark:text-zinc-100"
                              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                          }`}
                        >
                          {tab.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 탭 콘텐츠 */}
                  {currentTab && (
                    <div>
                      {/* 스크린샷 갤러리 */}
                      {screenshots.length > 0 && (
                        <div className="mb-6">
                          {/* 큰 이미지 */}
                          <div className="relative mb-4 flex items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                            <Image
                              src={screenshots[currentScreenshotIndex]}
                              alt={`${currentTab.title} 스크린샷`}
                              width={1200}
                              height={800}
                              className="h-auto max-h-96 w-full object-contain"
                            />
                          </div>

                          {/* 썸네일 탭 */}
                          {screenshots.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-2">
                              {screenshots.map((screenshot, index) => (
                                <button
                                  key={index}
                                  onClick={() =>
                                    setCurrentScreenshotIndex(index)
                                  }
                                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                                    currentScreenshotIndex === index
                                      ? "border-zinc-900 dark:border-zinc-100"
                                      : "border-zinc-200 opacity-60 hover:opacity-100 dark:border-zinc-700"
                                  }`}
                                >
                                  <Image
                                    src={screenshot}
                                    alt={`스크린샷 ${index + 1}`}
                                    width={200}
                                    height={150}
                                    className="h-full w-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* 설명 텍스트 */}
                      <p className="mb-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {currentTab.description}
                      </p>

                      {/* 키포인트 */}
                      {currentTab.keypoints && (
                        <div className="px-2">
                          <h4 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">
                            🔑 핵심 기능
                          </h4>
                          <ul className="space-y-2">
                            {currentTab.keypoints.map((point, idx) => (
                              <li
                                key={idx}
                                className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                              >
                                <div className="h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 스킬 태그 */}
              <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  기술 스택
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.skills.map((skill) => (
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
              </div>

              {/* 링크 버튼 */}
              <div className="mt-6 flex gap-3">
                {selectedProject.links.gitHub && (
                  <Link
                    href={selectedProject.links.gitHub}
                    target="_blank"
                    className="
                    inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200
                    bg-white px-4 py-3 text-sm font-medium text-zinc-700
                    transition-colors duration-200 hover:bg-zinc-100
                    dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300
                    dark:hover:bg-zinc-700
                  "
                  >
                    <Github size={18} />
                    GitHub
                  </Link>
                )}

                {selectedProject.links.demo && (
                  <Link
                    href={selectedProject.links.demo}
                    target="_blank"
                    className="
                    inline-flex flex-1 items-center justify-center gap-2 rounded-lg
                    bg-zinc-900 px-4 py-3 text-sm font-medium text-white
                    transition-colors duration-200 hover:bg-zinc-700
                    dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300
                  "
                  >
                    <ArrowUpRight size={18} />
                    Demo
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
