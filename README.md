# 📅 캘린더 & JSON 일정 관리 대시보드

달력 인터페이스와 JSON 데이터 실시간 편집기를 결합한 **하이브리드 일정 관리 대시보드**입니다.  
업무, 학습, 건강, 개인 카테고리로 일정을 분류하고, 직관적인 UI 또는 JSON 직접 편집을 통해 일정을 관리할 수 있습니다.

## 🛠️ 기술 스택

| 구분 | 기술 |
|------|------|
| 프레임워크 | [React](https://react.dev/) 19 |
| 빌드 도구 | [Vite](https://vite.dev/) 8 |
| 언어 | JavaScript (JSX) |
| 스타일링 | Vanilla CSS (다크 모드 기반, 글래스모피즘) |
| 폰트 | [Outfit](https://fonts.google.com/specimen/Outfit) / [Fira Code](https://fonts.google.com/specimen/Fira+Code) (Google Fonts) |
| 데이터 저장 | JSON 파일 (`src/data/events.json`) — Vite 커스텀 플러그인을 통한 서버 사이드 영속화 |
| 린트 | ESLint 10 |

## ✨ 주요 기능

### 📆 캘린더 뷰
- 월별 달력 그리드 (6주 × 7일) 표시
- 연도·월 드롭다운 및 이전/다음 달 탐색 버튼
- 선택된 날짜 하이라이트 및 오늘 날짜 표시
- 일요일(빨강) / 토요일(파랑) 색상 구분
- 해당 날짜에 등록된 일정의 카테고리별 색상 도트 표시

### 🗂️ 카테고리 필터링
- **전체** / **업무** / **학습** / **건강** / **개인** 5가지 카테고리
- 카테고리 칩 클릭으로 캘린더 도트 및 상세 목록 실시간 필터링
- 각 카테고리별 일정 개수 표시

### 📝 일정 관리 (CRUD)
- **일정 추가**: 모달 폼을 통해 제목, 시간, 장소, 카테고리, 설명, 태그 입력
- **일정 수정**: 기존 일정을 모달 폼에서 편집
- **일정 삭제**: 개별 일정 삭제 (해당 날짜에 일정이 없으면 키 자동 제거)
- 일정은 시간순으로 자동 정렬

### 💾 JSON 실시간 편집기
- 전체 이벤트 데이터를 JSON 형태로 직접 확인 및 편집
- JSON 문법 유효성 검증 및 에러 메시지 표시
- **변경 사항 적용**: 편집한 JSON을 파싱하여 캘린더에 즉시 반영
- **초기화**: 기본 데이터로 복원
- **복사**: 클립보드에 JSON 코드 복사
- **내보내기**: `events.json` 파일로 다운로드

### 🔄 서버 사이드 데이터 영속화
- Vite 커스텀 플러그인 (`eventsApiPlugin`)을 통해 `src/data/events.json` 파일을 직접 읽기/쓰기
- `GET /api/events`: 서버에서 최신 이벤트 데이터 로드
- `POST /api/events`: 변경된 이벤트 데이터를 JSON 파일에 저장
- 브라우저 새로고침 후에도 데이터 유지

## 📁 프로젝트 구조

```
create-list-react/
├── index.html              # HTML 진입점 (메타 태그, Google Fonts 로드)
├── package.json            # 의존성 및 스크립트 정의
├── vite.config.js          # Vite 설정 + events API 커스텀 플러그인
├── eslint.config.js        # ESLint 설정
├── public/                 # 정적 파일 (favicon 등)
├── src/
│   ├── main.jsx            # React 앱 진입점
│   ├── App.jsx             # 메인 애플리케이션 컴포넌트 (캘린더 + 에디터)
│   ├── App.css             # 앱 전체 스타일 (다크 모드, 글래스모피즘)
│   ├── index.css           # 글로벌 CSS 리셋 및 기본 스타일
│   ├── assets/             # 정적 에셋
│   └── data/
│       └── events.json     # 일정 데이터 (서버에서 읽기/쓰기)
└── dist/                   # 빌드 결과물
```

## 🚀 시작하기

### 사전 요구사항

- [Node.js](https://nodejs.org/) 18 이상

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

개발 서버가 실행되면 터미널에 표시된 URL(기본: `http://localhost:5173`)로 접속합니다.

### 프로덕션 빌드

```bash
# 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

> **참고**: 프로덕션 빌드에서는 Vite 커스텀 플러그인(서버 사이드 JSON 영속화)이 동작하지 않습니다.  
> 프로덕션 환경에서는 별도의 백엔드 API 서버를 구성해야 합니다.

### 기타 스크립트

```bash
# ESLint 검사
npm run lint
```

## 📊 데이터 형식

`events.json`의 구조는 다음과 같습니다:

```json
{
  "2026-06-17": [
    {
      "id": 1781659689966,
      "title": "RAG 초안 작성",
      "time": "09:00",
      "location": "사무실",
      "category": "work",
      "description": "금요일 발표 자료 만들기.",
      "tags": ["개발"]
    }
  ]
}
```

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | number | ✅ | 고유 식별자 (타임스탬프 기반) |
| `title` | string | ✅ | 일정 제목 |
| `time` | string | ✅ | 시간 (`HH:MM` 형식) |
| `category` | string | ✅ | 카테고리 (`work`, `study`, `health`, `personal`) |
| `location` | string | ❌ | 장소 |
| `description` | string | ❌ | 상세 설명 |
| `tags` | string[] | ❌ | 태그 목록 |

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.
