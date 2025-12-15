# SpotTodo 기술 사양서 (TRD)

## 권장 스택

| 영역 | 기술 | 버전 | 비고 |
|------|------|------|------|
| **프레임워크** | Next.js (App Router) | 15.x | 최신 stable |
| **언어** | TypeScript | 5.x | 타입 안전성 |
| **런타임** | Node.js | 20.x LTS | - |
| **UI 프레임워크** | shadcn/ui | latest | 컴포넌트 라이브러리 |
| **CSS** | Tailwind CSS | 3.4.x | 유틸리티 CSS |
| **데이터베이스** | PostgreSQL | 15.x | Supabase 호스팅 |
| **ORM** | Prisma | 6.x | 타입 안전 DB 접근 |
| **인증** | Auth.js (NextAuth) | 5.0.0-beta | v5 베타 |
| **상태관리** | Zustand | 4.5.x | 필요시에만 |
| **폼 검증** | Zod | 3.22.x | 스키마 검증 |
| **날짜 처리** | date-fns | 3.x | 경량 날짜 라이브러리 |
| **아이콘** | Lucide React | latest | - |
| **배포** | Vercel | - | Next.js 최적화 |

---

## 선정 이유

### Next.js 15 + App Router
- **React 19 정식 지원**: 최신 React 기능 활용 가능
- **Turbopack**: 개발 서버 시작 76.7% 빠름, Fast Refresh 96.3% 빠름
- **서버 컴포넌트**: JS 번들 크기 최소화, 초기 로딩 속도 향상
- **Server Actions**: API Route 없이 서버 로직 처리
- **대규모 서비스 대응**: Vercel 프로덕션 환경에서 검증됨

### shadcn/ui + Tailwind CSS
- **완전한 커스터마이징**: 패키지가 아닌 로컬 컴포넌트로 설치
- **접근성 기본 지원**: Radix UI 기반으로 a11y 준수
- **예쁜 기본 디자인**: 추가 스타일링 없이도 세련된 UI
- **AI 친화적**: 명확한 컴포넌트 구조로 AI 코딩에 적합

### Prisma + Supabase
- **타입 안전성**: TypeScript와 완벽 통합
- **관리형 DB**: 인프라 관리 부담 제거
- **Connection Pooling**: 서버리스 환경 최적화 (PgBouncer 내장)
- **실시간 기능**: 추후 실시간 동기화 확장 가능

### Auth.js v5
- **Next.js 15 호환**: App Router와 완벽 통합
- **다양한 인증**: OAuth (Google, GitHub 등) + Credentials 지원
- **Prisma Adapter**: DB 연동 간편

---

## 핵심 아키텍처 & 디렉토리 구조

```
spot/
├── src/
│   ├── app/                          # App Router (라우팅)
│   │   ├── (auth)/                   # 인증 라우트 그룹
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (main)/                   # 메인 앱 라우트 그룹
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── todos/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── categories/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── api/                      # API Routes (필요시)
│   │   │   └── auth/
│   │   │       └── [...nextauth]/
│   │   │           └── route.ts
│   │   │
│   │   ├── layout.tsx                # 루트 레이아웃
│   │   ├── page.tsx                  # 랜딩 페이지
│   │   ├── loading.tsx               # 글로벌 로딩
│   │   ├── error.tsx                 # 글로벌 에러
│   │   └── globals.css               # 글로벌 스타일
│   │
│   ├── components/                   # 컴포넌트
│   │   ├── ui/                       # shadcn/ui 컴포넌트
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── calendar.tsx
│   │   │   └── ...
│   │   │
│   │   ├── features/                 # 기능별 컴포넌트
│   │   │   ├── auth/
│   │   │   │   ├── login-form.tsx
│   │   │   │   └── register-form.tsx
│   │   │   ├── todos/
│   │   │   │   ├── todo-list.tsx
│   │   │   │   ├── todo-item.tsx
│   │   │   │   ├── todo-form.tsx
│   │   │   │   └── todo-filters.tsx
│   │   │   └── categories/
│   │   │       ├── category-list.tsx
│   │   │       └── category-form.tsx
│   │   │
│   │   └── layout/                   # 레이아웃 컴포넌트
│   │       ├── header.tsx
│   │       ├── sidebar.tsx
│   │       └── footer.tsx
│   │
│   ├── lib/                          # 유틸리티 & 설정
│   │   ├── prisma.ts                 # Prisma 클라이언트
│   │   ├── utils.ts                  # 유틸리티 함수 (cn 등)
│   │   └── validators.ts             # Zod 스키마
│   │
│   ├── hooks/                        # 커스텀 훅
│   │   ├── use-todos.ts
│   │   └── use-categories.ts
│   │
│   ├── actions/                      # Server Actions
│   │   ├── auth.ts
│   │   ├── todos.ts
│   │   └── categories.ts
│   │
│   ├── types/                        # TypeScript 타입
│   │   └── index.ts
│   │
│   └── auth.ts                       # Auth.js 설정
│
├── prisma/
│   └── schema.prisma                 # Prisma 스키마
│
├── public/                           # 정적 파일
│   └── ...
│
├── .env                              # 환경 변수
├── .env.example                      # 환경 변수 예시
├── next.config.ts                    # Next.js 설정
├── tailwind.config.ts                # Tailwind 설정
├── tsconfig.json                     # TypeScript 설정
├── components.json                   # shadcn/ui 설정
└── package.json
```

---

## 필수 라이브러리 목록 및 버전

### package.json

```json
{
  "name": "spot-todo",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",

    "@prisma/client": "^6.0.0",
    "next-auth": "5.0.0-beta.25",
    "@auth/prisma-adapter": "^2.0.0",

    "tailwindcss": "^3.4.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "tailwindcss-animate": "^1.0.7",

    "@radix-ui/react-dialog": "^1.0.0",
    "@radix-ui/react-dropdown-menu": "^2.0.0",
    "@radix-ui/react-label": "^2.0.0",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-slot": "^1.0.0",
    "@radix-ui/react-checkbox": "^1.0.0",
    "@radix-ui/react-popover": "^1.0.0",

    "lucide-react": "^0.400.0",
    "date-fns": "^3.6.0",
    "zod": "^3.23.0",
    "zustand": "^4.5.0",
    "react-day-picker": "^8.10.0",
    "bcryptjs": "^2.4.3"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "prisma": "^6.0.0",
    "@types/node": "^20.14.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@types/bcryptjs": "^2.4.6",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```

---

## Prisma 스키마

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

// Auth.js 필수 모델
model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  password      String?

  accounts      Account[]
  sessions      Session[]
  todos         Todo[]
  categories    Category[]

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

// 비즈니스 모델
model Category {
  id        String   @id @default(cuid())
  name      String
  color     String   @default("#6366f1")
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  todos     Todo[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([name, userId])
}

model Todo {
  id          String    @id @default(cuid())
  title       String
  description String?
  completed   Boolean   @default(false)
  dueDate     DateTime?
  priority    Priority  @default(MEDIUM)

  // 반복 설정
  repeatType  RepeatType?
  repeatEnd   DateTime?

  userId      String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  categoryId  String?
  category    Category? @relation(fields: [categoryId], references: [id], onDelete: SetNull)

  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  completedAt DateTime?

  @@index([userId])
  @@index([categoryId])
  @@index([dueDate])
}

enum Priority {
  LOW
  MEDIUM
  HIGH
}

enum RepeatType {
  DAILY
  WEEKLY
  MONTHLY
  YEARLY
}
```

---

## 환경 변수

```env
# .env.example

# Database (Supabase)
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres"

# Auth.js
AUTH_SECRET="openssl rand -hex 32 로 생성"
AUTH_URL="http://localhost:3000"

# OAuth (선택)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""
```

---

## AI 코딩 주의사항

### 필수 준수 규칙

| 규칙 | 상세 | 위반 시 문제 |
|------|------|-------------|
| ✅ **App Router 사용** | Pages Router 절대 금지 | 구조 불일치 |
| ✅ **서버 컴포넌트 기본** | "use client"는 꼭 필요한 경우만 | 번들 크기 증가 |
| ✅ **Server Actions** | API Route 대신 사용 | 불필요한 코드 |
| ✅ **shadcn CLI** | `npx shadcn@latest add [컴포넌트]` | 수동 설치 오류 |
| ✅ **TypeScript 엄격** | any 사용 금지, strict 모드 | 타입 안전성 저하 |

### React 19 변경사항

| 기존 (v18) | 변경 (v19) |
|-----------|-----------|
| `useFormState` | `useActionState` |
| `ref` prop 필요 | `forwardRef` 불필요 |

### Next.js 15 변경사항

| 항목 | 내용 |
|------|------|
| 캐싱 | fetch, GET Route Handler 기본 캐싱 안됨 |
| Turbopack | 개발 시 `--turbopack` 플래그 권장 |
| 설정 파일 | `next.config.ts` (TypeScript) 지원 |

### 코드 스타일

```typescript
// ✅ Good: 서버 컴포넌트 (기본)
export default async function TodoList() {
  const todos = await getTodos();
  return <div>{/* ... */}</div>;
}

// ✅ Good: 클라이언트 컴포넌트 (필요시만)
"use client";
export function TodoCheckbox({ id }: { id: string }) {
  // 인터랙션이 필요한 경우만
}

// ✅ Good: Server Action
"use server";
export async function createTodo(formData: FormData) {
  // 서버에서 실행
}

// ❌ Bad: 불필요한 클라이언트 컴포넌트
"use client";
export function TodoTitle({ title }: { title: string }) {
  return <h1>{title}</h1>; // 인터랙션 없음, 서버 컴포넌트로 충분
}
```

---

## 참고 자료

- [Next.js 15 공식 문서](https://nextjs.org/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [Prisma 문서](https://www.prisma.io/docs)
- [Auth.js v5 문서](https://authjs.dev)
- [Supabase 문서](https://supabase.com/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
