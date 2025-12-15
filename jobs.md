# SpotTodo 프로젝트 개발 기록

> 최종 업데이트: 2025-12-15 (세션 2)
> GitHub: https://github.com/baltop/spot-todo

---

## 📋 프로젝트 개요

### 서비스 정의
- **프로젝트명**: SpotTodo
- **설명**: 불특정 다수를 위한 아름다운 UI의 할일 관리 웹 서비스
- **타겟**: 20~40대 직장인/학생, 예쁜 UI를 선호하는 사용자

### 핵심 기능 (MVP)
| 우선순위 | 기능 | 상태 |
|---------|------|------|
| P0 | 할일 CRUD | ✅ 완료 |
| P0 | 체크리스트 (완료 토글) | ✅ 완료 |
| P0 | 마감일 설정 | ✅ 완료 |
| P0 | 사용자 인증 | ✅ 완료 |
| P1 | 카테고리 분류 | ✅ 완료 |
| P1 | 반복 일정 | ✅ 완료 |
| P1 | 우선순위 | ✅ 완료 |

### 고도화 기능
| 기능 | 상태 |
|------|------|
| 할일 필터링 (상태/카테고리/우선순위) | ✅ 완료 (세션 2) |
| 할일 검색 (제목/설명) | ✅ 완료 (세션 2) |
| 다크모드 | ✅ 완료 (세션 2) |
| 브라우저 푸시 알림 | ✅ 완료 (세션 2) |
| 팀 협업 및 할일 공유 | 🔜 추후 |
| 모바일 앱 | 🔜 추후 |
| 이메일 리마인더 | 🔜 추후 |

---

## 🛠 기술 스택

| 영역 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | 16.0.10 |
| 언어 | TypeScript | 5.x |
| 런타임 | React | 19.2.1 |
| UI | shadcn/ui + Tailwind CSS | 4.x |
| DB | PostgreSQL (Docker) | 18 |
| ORM | Prisma | 6.x |
| 인증 | Auth.js (NextAuth) | 5.0.0-beta.25 |
| 테마 | next-themes | latest |
| 컨테이너 | Docker Compose | - |

---

## 📁 프로젝트 구조

```
spot/
├── prisma/
│   └── schema.prisma           # DB 스키마 (User, Todo, Category)
├── src/
│   ├── app/
│   │   ├── (auth)/             # 인증 라우트 그룹
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── layout.tsx
│   │   ├── (main)/             # 메인 앱 라우트 그룹 (인증 필요)
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── todos/
│   │   │   │   ├── page.tsx    # 필터링/검색 포함
│   │   │   │   └── add-todo-button.tsx
│   │   │   ├── categories/
│   │   │   │   ├── page.tsx
│   │   │   │   └── add-category-button.tsx
│   │   │   └── layout.tsx      # 인증 체크 + Header/Sidebar
│   │   ├── api/auth/[...nextauth]/route.ts
│   │   ├── layout.tsx          # 루트 레이아웃 + ThemeProvider
│   │   ├── page.tsx            # 랜딩 페이지
│   │   └── globals.css         # 다크모드 CSS 포함
│   │
│   ├── components/
│   │   ├── ui/                 # shadcn/ui 컴포넌트 (13개)
│   │   ├── features/
│   │   │   ├── auth/           # LoginForm, RegisterForm
│   │   │   ├── todos/          # TodoItem, TodoList, TodoForm, TodoFilter
│   │   │   ├── categories/     # CategoryItem, CategoryList, CategoryForm
│   │   │   └── notifications/  # NotificationProvider (세션 2 추가)
│   │   ├── layout/             # Header, Sidebar
│   │   ├── theme-provider.tsx  # next-themes Provider (세션 2 추가)
│   │   └── theme-toggle.tsx    # 다크모드 토글 (세션 2 추가)
│   │
│   ├── hooks/
│   │   └── use-notifications.ts # 브라우저 알림 훅 (세션 2 추가)
│   │
│   ├── actions/                # Server Actions
│   │   ├── auth.ts             # register()
│   │   ├── todos.ts            # CRUD + 반복 로직 + 검색
│   │   └── categories.ts       # CRUD
│   │
│   ├── lib/
│   │   ├── prisma.ts           # Prisma 클라이언트
│   │   └── utils.ts            # cn() 유틸리티
│   │
│   ├── types/
│   │   ├── index.ts            # 공통 타입
│   │   └── next-auth.d.ts      # NextAuth 타입 확장
│   │
│   └── auth.ts                 # Auth.js 설정
│
├── docker-compose.yml          # PostgreSQL 18 설정 (세션 2 추가)
├── .env                        # 환경 변수 (로컬, git 제외)
├── .env.example                # 환경 변수 예시
├── .npmrc                      # npm 설정 (legacy-peer-deps)
├── package.json
├── PRD.md                      # 요구사항 정의서
├── TRD.md                      # 기술 사양서
├── Tasks.md                    # AI 코딩 프롬프트
└── jobs.md                     # 이 파일
```

---

## ✅ 세션 1 완료 항목

### Phase 1: 프로젝트 셋업 ✅
- [x] Next.js 16 프로젝트 생성
- [x] TypeScript 설정
- [x] Tailwind CSS 4 설정
- [x] shadcn/ui 초기화 및 컴포넌트 설치
- [x] Prisma 스키마 정의
- [x] Auth.js v5 설정
- [x] 폴더 구조 생성

### Phase 2: 인증 시스템 ✅
- [x] 회원가입 (Server Action)
- [x] 로그인 (Credentials Provider)
- [x] 세션 관리
- [x] 보호된 라우트 (리다이렉트)

### Phase 3: 할일 CRUD ✅
- [x] 할일 생성
- [x] 할일 목록 조회
- [x] 할일 수정
- [x] 할일 삭제
- [x] 완료 토글
- [x] 마감일 설정
- [x] 우선순위 설정
- [x] 반복 설정 UI

### Phase 4: 카테고리 CRUD ✅
- [x] 카테고리 생성 (12가지 색상)
- [x] 카테고리 목록 조회
- [x] 카테고리 수정
- [x] 카테고리 삭제
- [x] 할일과 카테고리 연결

### Phase 5: UI 페이지 ✅
- [x] 랜딩 페이지
- [x] 로그인/회원가입 페이지
- [x] 대시보드 (통계 카드, 진행률, 오늘의 할일)
- [x] 할일 목록 페이지
- [x] 카테고리 관리 페이지
- [x] 사이드바 네비게이션
- [x] 헤더 (사용자 메뉴)

---

## ✅ 세션 2 완료 항목 (2025-12-15)

### Phase 1: 데이터베이스 설정 ✅
- [x] Docker Compose로 PostgreSQL 18 설치
- [x] .env 환경 변수 설정
- [x] Prisma 스키마 DB 적용 (db:push)
- [x] 테스트 계정 생성

### Phase 2: 반복 일정 로직 ✅
- [x] `toggleTodo`에서 반복 할일 완료 시 다음 할일 자동 생성
- [x] `calculateNextDueDate` 함수 (DAILY/WEEKLY/MONTHLY/YEARLY)
- [x] `repeatEnd` 종료일 지원
- [x] TodoForm에 반복 종료일 선택 UI 추가

### Phase 3: 할일 필터링 ✅
- [x] TodoFilter 컴포넌트 생성
- [x] URL 검색 파라미터로 필터 상태 관리
- [x] 상태별 필터 (전체/진행중/완료)
- [x] 카테고리별 필터
- [x] 우선순위별 필터
- [x] 활성 필터 뱃지 표시

### Phase 4: 할일 검색 ✅
- [x] 검색 입력 UI 추가
- [x] 제목/설명 대소문자 무관 검색
- [x] 필터와 검색 조합 가능

### Phase 5: 다크모드 ✅
- [x] next-themes 패키지 설치
- [x] ThemeProvider 컴포넌트 생성
- [x] ThemeToggle 컴포넌트 (라이트/다크/시스템)
- [x] 헤더에 테마 토글 버튼 추가

### Phase 6: 마감일 알림 ✅
- [x] useNotifications 훅 생성 (Web Notifications API)
- [x] NotificationProvider 컴포넌트
- [x] 기한 초과/오늘 마감 할일 자동 감지
- [x] 브라우저 푸시 알림 지원
- [x] 알림 벨 아이콘 + 뱃지 UI

---

## ⚠️ 발생한 에러 및 해결 방법

### 1. Next.js 16과 NextAuth v5 호환성 문제

**에러 메시지:**
```
npm error ERESOLVE unable to resolve dependency tree
peer next@"^14.0.0-0 || ^15.0.0-0" from next-auth@5.0.0-beta.25
```

**원인:** NextAuth v5 beta가 아직 Next.js 16을 공식 지원하지 않음

**해결 방법:**
```bash
# .npmrc 파일 생성
echo "legacy-peer-deps=true" > .npmrc

# 또는 설치 시 옵션 추가
npm install --legacy-peer-deps
```

**주의사항:**
- 새 패키지 설치 시 항상 `--legacy-peer-deps` 옵션 필요
- `.npmrc` 파일이 있으면 자동 적용됨

---

### 2. shadcn CLI 설치 실패

**에러 메시지:**
```
Command failed with exit code 1: npm install '@radix-ui/react-slot'
```

**원인:** shadcn CLI가 내부적으로 npm을 사용하는데, legacy-peer-deps가 적용 안 됨

**해결 방법:**
1. `.npmrc` 파일에 `legacy-peer-deps=true` 추가
2. 그 후 shadcn 컴포넌트 설치

```bash
# .npmrc 먼저 생성
echo "legacy-peer-deps=true" > .npmrc

# 그 다음 shadcn 컴포넌트 설치
npx shadcn@latest add button input label card
```

---

### 3. create-next-app 기존 파일 충돌

**에러 메시지:**
```
The directory spot contains files that could conflict
```

**원인:** 디렉토리에 이미 파일이 존재

**해결 방법:**
```bash
# 임시 디렉토리에 생성 후 복사
npx create-next-app@latest temp-project --typescript --eslint --tailwind --src-dir --app
cp -r temp-project/* ./
rm -rf temp-project
```

---

### 4. Tailwind CSS v4 + shadcn 설정

**주의사항:**
- Tailwind CSS v4는 설정 방식이 다름
- `tailwind.config.ts` 대신 CSS 파일 내 `@theme` 사용
- shadcn init 시 자동으로 `globals.css` 업데이트됨

---

### 5. PostgreSQL 18 Docker 볼륨 마운트 에러 (세션 2)

**에러 메시지:**
```
PostgreSQL Database directory appears to contain a database; Skipping initialization
FATAL: data directory "/var/lib/postgresql/data" has wrong ownership
```

**원인:** PostgreSQL 18+에서 Docker 이미지의 데이터 디렉토리 구조가 변경됨. `pg_ctlcluster`와 호환되는 새로운 형식 사용.

**해결 방법:**
```yaml
# docker-compose.yml에서 볼륨 마운트 경로 변경
volumes:
  # 잘못된 방식 (기존)
  - postgres_data:/var/lib/postgresql/data

  # 올바른 방식 (PostgreSQL 18+)
  - postgres_data:/var/lib/postgresql
```

**주의사항:**
- PostgreSQL 18 이상에서는 반드시 `/var/lib/postgresql` 경로 사용
- 기존 볼륨이 있다면 삭제 후 재생성: `docker volume rm spot_postgres_data`

---

### 6. 포트 5432 이미 사용 중 (세션 2)

**에러 메시지:**
```
Error response from daemon: driver failed programming external connectivity:
Bind for 0.0.0.0:5432 failed: port is already allocated
```

**원인:** 로컬에 PostgreSQL이 이미 설치되어 5432 포트 사용 중

**해결 방법:**
```yaml
# docker-compose.yml에서 호스트 포트 변경
ports:
  - "5433:5432"  # 호스트 5433 → 컨테이너 5432
```

```bash
# .env 파일도 함께 수정
DATABASE_URL="postgresql://postgres:password@localhost:5433/spot_todo"
DIRECT_URL="postgresql://postgres:password@localhost:5433/spot_todo"
```

---

### 7. repeatType "none" 유효성 검사 에러 (세션 2)

**에러 메시지:**
```
Invalid enum value. Expected 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY', received 'none'
```

**원인:** TodoForm에서 반복 없음을 "none" 문자열로 전송하는데, Zod 스키마에서 enum 값으로 파싱하려 함

**해결 방법:**
```typescript
// src/actions/todos.ts - createTodo, updateTodo 함수에서
const repeatTypeValue = formData.get("repeatType") as string;

// "none" 값 필터링 후 스키마 파싱
repeatType: repeatTypeValue && repeatTypeValue !== "none"
  ? repeatTypeValue as RepeatType
  : undefined,
```

---

## 🚀 시스템 구동 가이드 (DB 포함)

### 최초 설정 (한 번만)

#### 1. 의존성 설치
```bash
npm install --legacy-peer-deps
```

#### 2. 환경 변수 설정
```bash
# .env 파일 생성 (.env.example 참고)
cp .env.example .env

# AUTH_SECRET 생성
openssl rand -hex 32
# 출력된 값을 .env의 AUTH_SECRET에 설정
```

**.env 파일 내용:**
```env
DATABASE_URL="postgresql://postgres:password@localhost:5433/spot_todo"
DIRECT_URL="postgresql://postgres:password@localhost:5433/spot_todo"
AUTH_SECRET="<openssl rand -hex 32로 생성한 값>"
AUTH_URL="http://localhost:3000"
```

#### 3. PostgreSQL 컨테이너 시작
```bash
# 백그라운드에서 PostgreSQL 시작
docker compose up -d

# 컨테이너 상태 확인
docker compose ps

# 로그 확인 (문제 발생 시)
docker compose logs postgres
```

#### 4. 데이터베이스 스키마 적용
```bash
# Prisma 클라이언트 생성
npm run db:generate

# 스키마를 DB에 적용
npm run db:push
```

---

### 매일 개발 시작 시

#### 1. Docker 컨테이너 확인/시작
```bash
# 컨테이너 상태 확인
docker compose ps

# 중지된 경우 시작
docker compose up -d
```

#### 2. 개발 서버 실행
```bash
npm run dev
# http://localhost:3000 접속
```

---

### 개발 종료 시 (선택)

```bash
# Docker 컨테이너 중지 (데이터 유지)
docker compose stop

# 또는 컨테이너 완전 삭제 (데이터는 볼륨에 유지)
docker compose down

# 데이터까지 완전 삭제 (주의!)
docker compose down -v
```

---

### 추가 구현 가능한 기능

| 우선순위 | 기능 | 난이도 | 상태 |
|---------|------|--------|------|
| 1 | 팀 협업 및 할일 공유 | 상 | 🔜 추후 |
| 2 | 이메일 리마인더 | 중 | 🔜 추후 |
| 3 | 모바일 앱 (PWA) | 상 | 🔜 추후 |
| 4 | 캘린더 뷰 | 중 | 🔜 추후 |
| 5 | 할일 드래그 앤 드롭 정렬 | 중 | 🔜 추후 |

---

### 명령어 정리

```bash
# === 개발 ===
npm run dev           # 개발 서버 (http://localhost:3000)
npm run build         # 프로덕션 빌드
npm run start         # 프로덕션 서버

# === 데이터베이스 ===
npm run db:generate   # Prisma 클라이언트 생성
npm run db:push       # 스키마 DB 적용
npm run db:studio     # Prisma Studio (DB GUI)

# === Docker ===
docker compose up -d      # PostgreSQL 시작
docker compose ps         # 컨테이너 상태
docker compose logs -f    # 로그 실시간 확인
docker compose stop       # 컨테이너 중지
docker compose down       # 컨테이너 삭제
docker compose down -v    # 컨테이너 + 볼륨 삭제

# === shadcn/ui ===
npx shadcn@latest add [컴포넌트명]
```

---

## 📝 기술적 주의사항

### Server Components vs Client Components
- 기본은 **Server Component** (데이터 페칭)
- `"use client"`는 **인터랙션 필요시만** (클릭, 입력, 상태)
- 작은 클라이언트 컴포넌트로 분리 권장

### Server Actions 패턴
```typescript
"use server";

export async function createTodo(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인 필요" };
  }
  // ... 로직
  revalidatePath("/todos");
  return { success: true };
}
```

### Prisma 사용
```typescript
// lib/prisma.ts의 싱글톤 인스턴스 사용
import { prisma } from "@/lib/prisma";

// 관계 포함 조회
const todos = await prisma.todo.findMany({
  include: { category: true },
});
```

---

## 📚 참고 문서

- [PRD.md](./PRD.md) - 요구사항 정의서
- [TRD.md](./TRD.md) - 기술 사양서 (상세 스택, 디렉토리 구조, Prisma 스키마)
- [Tasks.md](./Tasks.md) - AI 코딩 프롬프트

---

## 🔗 외부 문서

- [Next.js 16 문서](https://nextjs.org/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [Prisma 문서](https://www.prisma.io/docs)
- [Auth.js v5 문서](https://authjs.dev)
- [PostgreSQL 문서](https://www.postgresql.org/docs/)
- [Docker Compose 문서](https://docs.docker.com/compose/)
- [next-themes 문서](https://github.com/pacocoursey/next-themes)
