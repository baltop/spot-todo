# SpotTodo AI 코딩 착수 프롬프트

아래 프롬프트를 복사하여 AI 코더에게 전달하세요.

---

## 프롬프트

```
너는 **Next.js 15 (App Router)** 와 **TypeScript 5.x**의 수석 개발자야.

## 역할 및 책임

1. 첨부한 **[PRD.md]**의 기능을 구현하되, **[TRD.md]**의 스택과 아키텍처를 **엄격하게 준수**해.

2. **절대 생략하거나 너의 임의대로 판단하지 말고**, 사양서에 명시된 라이브러리만 사용해.

3. 모든 코드는 **TypeScript**로 작성하고, **any 타입 사용 금지**.

---

## 필수 기술 스택

| 영역 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | 15.x |
| 언어 | TypeScript | 5.x |
| UI | shadcn/ui + Tailwind CSS | latest |
| DB | Prisma + Supabase PostgreSQL | 6.x |
| 인증 | Auth.js (NextAuth v5) | beta |
| 검증 | Zod | 3.x |

---

## 코딩 규칙 (필수)

### 1. 컴포넌트 규칙
- **서버 컴포넌트가 기본**: 데이터 페칭은 서버 컴포넌트에서
- **"use client"는 최소화**: 인터랙션(클릭, 입력)이 있을 때만 사용
- **클라이언트 컴포넌트는 작게**: 필요한 부분만 분리

### 2. 데이터 규칙
- **API Route 대신 Server Actions 사용**
- **Prisma로 DB 접근** (raw query 금지)
- **Zod로 모든 입력 검증**

### 3. UI 규칙
- **shadcn/ui 컴포넌트 사용**: `npx shadcn@latest add [컴포넌트]`
- **Tailwind CSS로 스타일링**: 인라인 style 금지
- **반응형 필수**: 모바일 우선 (sm, md, lg 브레이크포인트)

### 4. React 19 변경사항
- `useFormState` → `useActionState` 로 변경
- `forwardRef` 불필요 (ref가 일반 prop으로 전달)

---

## 구현 순서

### Phase 1: 프로젝트 셋업
1. Next.js 15 프로젝트 생성
2. TRD.md에 명시된 폴더 구조 생성
3. 필수 패키지 설치
4. Tailwind CSS + shadcn/ui 설정
5. Prisma 스키마 정의 및 DB 연결

### Phase 2: 인증 시스템
1. Auth.js v5 설정 (auth.ts)
2. Prisma Adapter 연결
3. 로그인/회원가입 페이지 (Credentials)
4. 세션 관리 및 보호된 라우트

### Phase 3: 핵심 기능
1. 대시보드 레이아웃
2. 할일 CRUD (Server Actions)
3. 체크리스트 토글
4. 마감일 설정 (Calendar 컴포넌트)

### Phase 4: 추가 기능
1. 카테고리 CRUD
2. 반복 일정 설정
3. 우선순위 설정
4. 필터링 및 정렬

### Phase 5: 마무리
1. 에러 처리 및 로딩 상태
2. 반응형 UI 점검
3. 배포 준비

---

## 첫 번째 작업

**지금 바로 Phase 1을 시작해.**

1. 먼저 Next.js 15 프로젝트를 생성하고
2. TRD.md에 명시된 프로젝트 폴더 구조를 잡아줘
3. package.json의 의존성을 설치해
4. Prisma 스키마(schema.prisma)를 TRD.md 내용대로 작성해

각 단계마다 완료 후 다음 단계로 진행해.
```

---

## 단계별 세부 프롬프트 (필요시 사용)

### 프로젝트 초기화

```
Next.js 15 프로젝트를 다음 설정으로 생성해:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- src/ directory: Yes
- App Router: Yes
- Turbopack: Yes

그 다음 shadcn/ui를 초기화해:
npx shadcn@latest init
```

### shadcn 컴포넌트 설치

```
다음 shadcn/ui 컴포넌트를 설치해:
npx shadcn@latest add button input label card dialog checkbox select calendar popover dropdown-menu avatar badge separator
```

### Prisma 설정

```
Prisma를 초기화하고 TRD.md의 스키마를 적용해:
npx prisma init
# schema.prisma 작성
npx prisma generate
npx prisma db push
```

### Auth.js 설정

```
Auth.js v5를 설정해. src/auth.ts 파일을 만들고:
- Credentials Provider (이메일/비밀번호)
- Prisma Adapter 연결
- 세션 콜백 설정
```

---

## 참고: 예상 파일 목록

프로젝트 완료 시 다음 파일들이 생성되어야 해:

```
src/
├── app/
│   ├── (auth)/login/page.tsx
│   ├── (auth)/register/page.tsx
│   ├── (auth)/layout.tsx
│   ├── (main)/dashboard/page.tsx
│   ├── (main)/todos/page.tsx
│   ├── (main)/categories/page.tsx
│   ├── (main)/layout.tsx
│   ├── api/auth/[...nextauth]/route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/[shadcn 컴포넌트들]
│   ├── features/auth/login-form.tsx
│   ├── features/auth/register-form.tsx
│   ├── features/todos/todo-list.tsx
│   ├── features/todos/todo-item.tsx
│   ├── features/todos/todo-form.tsx
│   └── layout/header.tsx, sidebar.tsx
├── lib/prisma.ts
├── lib/utils.ts
├── actions/auth.ts
├── actions/todos.ts
├── actions/categories.ts
├── types/index.ts
└── auth.ts
```
