# SpotTodo 프로젝트 개발 기록

> 최종 업데이트: 2024-12-13 (세션 1)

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

### 고도화 기능 (추후)
- 푸시 알림 / 이메일 리마인더
- 팀 협업 및 할일 공유
- 모바일 앱
- 다크모드
- 할일 검색 및 필터링

---

## 🛠 기술 스택

| 영역 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | 16.0.10 |
| 언어 | TypeScript | 5.x |
| 런타임 | React | 19.2.1 |
| UI | shadcn/ui + Tailwind CSS | 4.x |
| DB | PostgreSQL (Supabase) | - |
| ORM | Prisma | 6.x |
| 인증 | Auth.js (NextAuth) | 5.0.0-beta.25 |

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
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── todos/
│   │   │   │   ├── page.tsx
│   │   │   │   └── add-todo-button.tsx
│   │   │   ├── categories/
│   │   │   │   ├── page.tsx
│   │   │   │   └── add-category-button.tsx
│   │   │   └── layout.tsx      # 인증 체크 + Header/Sidebar
│   │   ├── api/auth/[...nextauth]/route.ts
│   │   ├── layout.tsx          # 루트 레이아웃
│   │   ├── page.tsx            # 랜딩 페이지
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/                 # shadcn/ui 컴포넌트 (13개)
│   │   ├── features/
│   │   │   ├── auth/           # LoginForm, RegisterForm
│   │   │   ├── todos/          # TodoItem, TodoList, TodoForm
│   │   │   └── categories/     # CategoryItem, CategoryList, CategoryForm
│   │   └── layout/             # Header, Sidebar
│   │
│   ├── actions/                # Server Actions
│   │   ├── auth.ts             # register()
│   │   ├── todos.ts            # createTodo, getTodos, updateTodo, deleteTodo, toggleTodo
│   │   └── categories.ts       # createCategory, getCategories, updateCategory, deleteCategory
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
├── .env                        # 환경 변수 (로컬)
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

## 🚀 다음 세션 시작 가이드

### 즉시 해야 할 일

#### 1. 데이터베이스 연결 (필수)
```bash
# Supabase 프로젝트 생성 후 .env 수정
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres"
AUTH_SECRET="openssl rand -hex 32로 생성한 값"

# DB 스키마 적용
npm run db:push
```

#### 2. 테스트
```bash
npm run dev
# http://localhost:3000 접속
# 회원가입 → 로그인 → 할일/카테고리 CRUD 테스트
```

### 추가 구현 가능한 기능

| 우선순위 | 기능 | 난이도 | 예상 작업 |
|---------|------|--------|----------|
| 1 | 반복 일정 로직 | 중 | ✅ 완료 |
| 2 | 할일 필터링 | 하 | ✅ 완료 |
| 3 | 할일 검색 | 하 | ✅ 완료 |
| 4 | 다크모드 | 하 | ✅ 완료 |
| 5 | 마감일 알림 | 중 | ✅ 완료 |

### 명령어 정리

```bash
# 개발 서버
npm run dev

# 빌드
npm run build

# Prisma 관련
npm run db:generate  # 클라이언트 생성
npm run db:push      # 스키마 적용
npm run db:studio    # DB GUI

# shadcn 컴포넌트 추가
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
- [Supabase 문서](https://supabase.com/docs)
