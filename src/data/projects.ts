export interface Project {
  id: number;
  url: string;
  image: string;
  title: string;
  meta: string;
  description: string;
  skills: string[];
  links: {
    gitHub: string;
    demo?: string;
  };
  tags: string[];
  details: {
    tabs: {
      title: string;
      screenshot: string[];
      description: string;
      keypoints: string[];
    }[];
  };
}

export const projects: Project[] = [
  {
    id: 0,
    url: "/projects/react-webpack-starter",
    image:
      "/images/projects/react-webpack-starter/react-webpack-starter_image.png",
    title: "⚙️ React Webpack Starter",
    meta: "React · Webpack Starter",
    description:
      "React 실행 환경과 번들링 구조를 Webpack으로 직접 구성하고, 코드 스플리팅과 자산 로딩 흐름을 검증한 스타터 프로젝트입니다.",
    skills: ["React", "TypeScript", "Webpack", "React Router", "CSS"],
    links: {
      gitHub: "https://github.com/eileen819/react-webpack-starter",
    },
    tags: ["번들링_구조", "코드_스플리팅", "개발환경_구성"],
    details: {
      tabs: [
        {
          title: "개요",
          screenshot: [
            "/images/projects/react-webpack-starter/react-webpack-starter_image.png",
          ],
          description:
            "공통 Layout과 라우트 구조를 기반으로 구성한 대시보드형 데모 화면입니다.",
          keypoints: [
            "Overview를 기본 화면으로 구성",
            "Analytics, Customers, Settings 페이지를 라우트 단위로 분리",
            "UI보다 실행 환경과 번들링 구조 검증에 초점을 둔 데모 구성",
          ],
        },
        {
          title: "아키텍처",
          screenshot: [
            "/images/projects/react-webpack-starter/react_webpack_starter_architecture_01.png",
            "/images/projects/react-webpack-starter/react_webpack_starter_architecture_02.png",
          ],
          description:
            "Webpack 설정 분리, React 실행 흐름, 개발 환경과 운영 빌드 결과를 구조적으로 정리한 화면입니다.",
          keypoints: [
            "webpack.common.js / webpack.dev.js / webpack.prod.js로 설정 분리",
            "React Router와 공통 Layout 위에 페이지 단위 lazy loading 구성",
            "운영 빌드에서 공통 청크 분리와 CSS 추출 구조 적용",
          ],
        },
        {
          title: "코드 스플리팅",
          screenshot: [
            "/images/projects/react-webpack-starter/react_webpack_starter_code_splitting.png",
          ],
          description:
            "React.lazy와 Bundle Analyzer를 통해 라우트 단위 코드 분할과 청크 분리 결과를 검증한 화면입니다.",
          keypoints: [
            "Analytics, Customers, Settings 페이지를 React.lazy로 분리",
            "초기 번들에 모든 페이지 코드를 포함하지 않도록 구성",
            "Bundle Analyzer로 엔트리 번들, 공통 청크, 페이지 청크 분리 여부 확인",
          ],
        },
        {
          title: "네트워크 검증",
          screenshot: [
            "/images/projects/react-webpack-starter/react_webpack_starter_network_01.png",
            "/images/projects/react-webpack-starter/react_webpack_starter_network_02.png",
          ],
          description:
            "브라우저 Network 탭을 통해 초기 진입과 라우트 전환 시 청크 요청 흐름을 비교한 화면입니다.",
          keypoints: [
            "초기 진입 시 필요한 초기 청크만 로드",
            "특정 라우트 진입 시 해당 페이지 청크가 추가 요청되는 흐름 확인",
            "코드 분할 결과가 실제 네트워크 요청에 반영되는지 검증",
          ],
        },
        {
          title: "스타일 / 라우팅",
          screenshot: [
            "/images/projects/react-webpack-starter/react_webpack_starter_style_routing.png",
          ],
          description:
            "개발 · 운영 환경의 스타일 처리 차이와 SPA direct access fallback 흐름을 정리한 화면입니다.",
          keypoints: [
            "개발 환경에서는 style-loader로 스타일을 DOM에 주입",
            "운영 환경에서는 MiniCssExtractPlugin으로 CSS 파일을 분리",
            "historyApiFallback을 통해 direct access 시 index.html fallback 처리",
          ],
        },
      ],
    },
  },
  {
    id: 1,
    url: "/projects/datemode",
    image: "/images/projects/datemode/dateMode_image.png",
    title: "🗺️ DateMode",
    meta: "Next.js · AI Recommendation",
    description:
      "사용자 조건에 맞는 데이트 코스를 AI로 생성하고, 실제 장소 검증과 지도 시각화를 연결한 추천 서비스입니다.",
    skills: ["Next.js", "Supabase", "Gemini", "Kakao Maps"],
    links: {
      gitHub: "https://github.com/eileen819/datemode",
      demo: "https://datemode.vercel.app/",
    },
    tags: ["AI_추천", "장소_검증", "지도_시각화"],
    details: {
      tabs: [
        {
          title: "홈",
          screenshot: ["/images/projects/datemode/datemode_screenshot_1.png"],
          description:
            "사용자의 일정과 조건을 입력해 데이트 코스 추천을 시작하는 화면입니다.",
          keypoints: [
            "지역, 카테고리, 예산, 시간대 조건 선택",
            "선택한 조건을 기반으로 추천 요청 시작",
            "추천에 필요한 입력값을 빠르게 설정할 수 있는 폼 구성",
          ],
        },
        {
          title: "추천 결과",
          screenshot: ["/images/projects/datemode/datemode_screenshot_2.png"],
          description:
            "입력한 조건을 바탕으로 생성된 데이트 코스와 추천 장소를 한눈에 확인하는 화면입니다.",
          keypoints: [
            "사용자 조건 기반 데이트 코스 추천 결과 생성",
            "추천 코스 요약 정보를 카드 형식으로 제공",
            "기존 조건을 바탕으로 다른 코스 다시 추천받기",
          ],
        },
        {
          title: "코스 상세",
          screenshot: ["/images/projects/datemode/datemode_screenshot_3.png"],
          description:
            "선택한 추천 코스를 기준으로 장소 정보와 이동 흐름을 더 자세히 확인하는 화면입니다.",
          keypoints: [
            "코스별 장소 정보 상세 확인",
            "실제 장소 데이터 검증 결과 반영",
            "지도 기반 이동 동선 시각화",
          ],
        },
        {
          title: "북마크",
          screenshot: ["/images/projects/datemode/datemode_screenshot_4.png"],
          description:
            "저장한 추천 코스를 모아보고 다시 확인할 수 있는 화면입니다.",
          keypoints: [
            "관심 있는 코스 북마크 저장",
            "저장한 추천 코스를 모아보기",
            "저장한 코스의 북마크 해제 지원",
          ],
        },
      ],
    },
  },
  {
    id: 2,
    url: "/projects/twircle",
    image: "/images/projects/twircle/twircle_image.png",
    title: "🌐 Twircle",
    meta: "React · Realtime SNS",
    description:
      "실시간 댓글, 좋아요, 알림 기능을 구현하며 사용자 간 상호작용 흐름을 설계한 SNS 서비스입니다.",
    skills: ["React", "TypeScript", "Firebase"],
    links: {
      gitHub: "https://github.com/eileen819/twircle",
      demo: "https://twircle.vercel.app",
    },
    tags: ["실시간_서비스", "댓글_구조", "알림_시스템"],
    details: {
      tabs: [
        {
          title: "타임라인",
          screenshot: ["/images/projects/twircle/twircle_timeline.png"],
          description:
            "실시간으로 반영되는 게시글 목록을 확인하고 상호작용할 수 있는 메인 화면입니다.",
          keypoints: [
            "Firestore 실시간 구독 기반 타임라인 반영",
            "좋아요, 댓글 수 등 게시글 상태 즉시 확인",
            "사용자 흐름에 맞춘 SNS 스타일 피드 구성",
          ],
        },
        {
          title: "게시글",
          screenshot: [
            "/images/projects/twircle/twircle_posts_1.png",
            "/images/projects/twircle/twircle_posts_2.png",
          ],
          description:
            "게시글 작성부터 상세 조회, 댓글과 대댓글 상호작용까지 이어지는 핵심 화면입니다.",
          keypoints: [
            "텍스트와 이미지 업로드를 포함한 게시글 작성",
            "게시글 상세 화면에서 댓글 흐름 실시간 반영",
            "댓글과 대댓글을 연결하는 트리형 구조 설계",
          ],
        },
        {
          title: "검색",
          screenshot: ["/images/projects/twircle/twircle_search.png"],
          description:
            "사용자와 게시글을 검색하고 관련 결과를 탐색할 수 있는 화면입니다.",
          keypoints: [
            "키워드 기반 사용자 검색 지원",
            "해시태그 클릭과 검색 결과 페이지 연결",
            "탐색 흐름에 맞춘 검색 결과 UI 구성",
          ],
        },
        {
          title: "프로필",
          screenshot: ["/images/projects/twircle/twircle_profile.png"],
          description:
            "사용자 정보를 관리하고, 작성한 게시글과 좋아요한 글을 모아볼 수 있는 개인 페이지입니다.",
          keypoints: [
            "프로필 수정 내용과 사용자 상태 반영",
            "작성한 게시글 목록 확인",
            "좋아요한 게시글 모아보기",
          ],
        },
        {
          title: "알림",
          screenshot: ["/images/projects/twircle/twircle_notifications.png"],
          description:
            "좋아요, 댓글, 팔로우 같은 활동을 알림으로 확인할 수 있는 화면입니다.",
          keypoints: [
            "이벤트 발생 시 사용자별 알림 데이터 생성",
            "알림 클릭 시 읽음 처리와 연결 페이지 이동",
            "상호작용 이력을 빠르게 확인할 수 있는 UI 구성",
          ],
        },
      ],
    },
  },
  {
    id: 3,
    url: "/projects/newflix",
    image: "/images/projects/newflix/newflix_image.png",
    title: "🎬 Newflix",
    meta: "React · Media Platform",
    description:
      "TMDB API를 기반으로 영화 · TV 정보를 탐색하고, 모달 인터랙션과 애니메이션으로 몰입감 있는 UI를 구현한 서비스입니다.",
    skills: ["React", "TypeScript", "TanStack Query", "Framer Motion"],
    links: {
      gitHub: "https://github.com/eileen819/newflix",
      demo: "https://newflix-eileen.vercel.app/",
    },
    tags: ["콘텐츠_탐색", "상세_모달", "검색_기능"],
    details: {
      tabs: [
        {
          title: "홈",
          screenshot: [
            "/images/projects/newflix/newflix_home_1.png",
            "/images/projects/newflix/newflix_home_2.png",
          ],
          description:
            "대표 콘텐츠를 강조하는 메인 비주얼과 카테고리별 슬라이드를 통해 다양한 콘텐츠를 탐색할 수 있는 메인 화면입니다.",
          keypoints: [
            "대표 콘텐츠를 강조하는 메인 비주얼 구성",
            "카테고리별 콘텐츠 슬라이드 탐색",
            "반응형 레이아웃을 고려한 메인 화면 구성",
          ],
        },
        {
          title: "상세 모달",
          screenshot: ["/images/projects/newflix/newflix_modal.png"],
          description:
            "선택한 콘텐츠의 상세 정보와 예고편을 모달에서 확인할 수 있는 화면입니다.",
          keypoints: [
            "콘텐츠 상세 정보와 트레일러 데이터 조회",
            "URL 상태와 연동된 상세 모달 구현",
            "Framer Motion 기반 자연스러운 전환 효과 적용",
          ],
        },
        {
          title: "검색",
          screenshot: ["/images/projects/newflix/newflix_search.png"],
          description:
            "키워드를 기반으로 원하는 콘텐츠를 검색하고 결과를 확인할 수 있는 화면입니다.",
          keypoints: [
            "검색어 기반 콘텐츠 결과 조회",
            "검색 결과 목록과 기본 상태 화면 구성",
            "탐색 흐름을 자연스럽게 이어가는 검색 UI 설계",
          ],
        },
      ],
    },
  },
  {
    id: 4,
    url: "/projects/dnd",
    image: "/images/projects/dnd/dnd_image.png",
    title: "📋 DnD To-Do List",
    meta: "React · Productivity Board",
    description:
      "드래그 앤 드롭 기반으로 태스크 이동과 상태 관리를 구현한 Kanban 스타일 일정 관리 앱입니다.",
    skills: ["React", "TypeScript", "@hello-pangea/dnd", "Recoil"],
    links: {
      gitHub: "https://github.com/eileen819/dnd-todo",
      demo: "https://eileen819.github.io/dnd-todo/",
    },
    tags: ["드래그_앤_드롭", "칸반_보드", "상태_관리"],
    details: {
      tabs: [
        {
          title: "보드/카드 이동",
          screenshot: ["/images/projects/dnd/dnd_main.gif"],
          description:
            "보드와 카드를 드래그 앤 드롭으로 이동하며 순서와 위치를 변경할 수 있는 메인 화면입니다.",
          keypoints: [
            "보드 재정렬과 카드 이동 흐름 지원",
            "드래그 앤 드롭 기반 인터랙션 구현",
            "이동 결과를 상태에 반영해 UI 즉시 업데이트",
          ],
        },
        {
          title: "카드 수정",
          screenshot: ["/images/projects/dnd/dnd_edit.png"],
          description:
            "선택한 카드의 내용을 모달에서 수정하고 변경 사항을 반영할 수 있는 화면입니다.",
          keypoints: [
            "편집 버튼 클릭 시 수정 모달 열기",
            "입력한 내용 변경 후 카드 상태 업데이트",
            "간단한 인터랙션으로 빠른 카드 편집 지원",
          ],
        },
        {
          title: "보드/카드 삭제",
          screenshot: ["/images/projects/dnd/dnd_delete.gif"],
          description:
            "보드와 카드를 휴지통 영역으로 드롭해 삭제할 수 있도록 구성한 인터랙션 화면입니다.",
          keypoints: [
            "휴지통 드롭을 활용한 삭제 UX 구현",
            "보드와 카드를 각각 처리하는 삭제 구조 설계",
            "라이브러리 제약을 고려한 드롭 영역 구성",
          ],
        },
      ],
    },
  },
  {
    id: 5,
    url: "/projects/coin-list",
    image: "/images/projects/coin-list/coinlist_image.png",
    title: "📈 Coin List",
    meta: "React · Data Dashboard",
    description:
      "실시간 암호화폐 시세를 조회하고 서버 상태 관리와 UI 흐름을 함께 다룬 데이터 조회 서비스입니다.",
    skills: ["React", "TypeScript", "TanStack Query", "Recoil"],
    links: {
      gitHub: "https://github.com/eileen819/coin-list",
      demo: "https://eileen819.github.io/coin-list/",
    },
    tags: ["시세_조회", "코인_컨버터", "차트_시각화"],
    details: {
      tabs: [
        {
          title: "코인 목록",
          screenshot: ["/images/projects/coin-list/coin-list_main.png"],
          description:
            "주요 코인 목록을 확인하고 원하는 코인의 상세 화면으로 이동할 수 있는 메인 화면입니다.",
          keypoints: [
            "주요 코인 목록 조회",
            "코인 아이콘과 이름을 함께 보여주는 리스트 구성",
            "선택한 코인 상세 화면으로 자연스럽게 이동",
          ],
        },
        {
          title: "상세 정보",
          screenshot: ["/images/projects/coin-list/coin-list_detail.png"],
          description:
            "선택한 코인의 기본 정보와 공급량 등 핵심 데이터를 확인할 수 있는 상세 화면입니다.",
          keypoints: [
            "랭크, 심볼, 현재가 등 기본 정보 제공",
            "코인 설명과 공급량 정보 확인",
            "상세 화면 내부 탭으로 가격과 차트 흐름 탐색",
          ],
        },
        {
          title: "시세 / 차트",
          screenshot: [
            "/images/projects/coin-list/coin-list_price.png",
            "/images/projects/coin-list/coin-list_chart.png",
          ],
          description:
            "가격 정보와 차트 탭을 전환하며 코인의 시세 흐름을 시각적으로 확인할 수 있는 화면입니다.",
          keypoints: [
            "Price 탭에서 컨버터와 HLOC 정보 제공",
            "Chart 탭에서 line 차트와 candle 차트 제공",
            "탭 전환을 통해 가격 데이터와 시세 흐름 비교",
          ],
        },
      ],
    },
  },
  {
    id: 6,
    url: "/projects/moment-app",
    image: "/images/projects/moment-app/momentApp_screenshot.png",
    title: "📝 Moment App",
    meta: "Vanilla JS · Productivity App",
    description:
      "할 일 관리와 D-Day, 명언, 날씨 기능을 결합해 일상 기록 경험을 확장한 바닐라 JS 기반 앱입니다.",
    skills: ["JavaScript", "HTML", "CSS"],
    links: {
      gitHub: "https://github.com/eileen819/moment-app",
      demo: "https://moment-of-today.netlify.app/",
    },
    tags: ["할일_관리", "날씨_정보", "대시보드_UI"],
    details: {
      tabs: [
        {
          title: "대시보드",
          screenshot: ["/images/projects/moment-app/momentApp_screenshot.png"],
          description:
            "시간, 날씨, D-Day, 명언, To-Do 기능을 한 화면에 담아 일상 정보를 간단하게 관리할 수 있도록 구성한 대시보드형 앱입니다.",
          keypoints: [
            "할 일 추가와 삭제 기능 지원",
            "실시간 날씨와 D-Day 정보 제공",
            "핵심 정보를 한 화면에 배치한 대시보드형 UI 구성",
          ],
        },
      ],
    },
  },
];
