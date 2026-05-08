# Codyssey React SPA

React + React Router + Supabase 기반 단일 도메인 CRUD.

## 라우트 (5개 + 404)

| 경로 | 컴포넌트 |
|---|---|
| `/` | HomePage |
| `/items` | ItemListPage |
| `/items/new` | ItemFormPage (mode=create) |
| `/items/:id` | ItemDetailPage |
| `/items/:id/edit` | ItemFormPage (mode=edit) |
| `*` | NotFoundPage |

## 컴포넌트 (재사용 8개+)

- `Layout` (네비게이션 + Outlet)
- `ItemList` / `ItemCard` / `ItemForm`
- `Loading` / `EmptyState` / `ErrorState` (로딩·빈·에러 통일)
- 페이지 컴포넌트들 (UI 컴포넌트와 분리)

## 상태 관리

| 상태 | 어디서 |
|---|---|
| 폼 입력 (controlled) | `ItemForm` 내부 useState |
| 목록 데이터 + 로딩/에러 | `useItems` 커스텀 훅 |
| 단건 데이터 + 로딩/에러 | `useItemDetail` 커스텀 훅 |
| 제출 중 | 페이지 컴포넌트 내부 useState |

데이터 조회/갱신 흐름은 모두 `hooks/useItems.js` 의 커스텀 훅으로 분리.

## 폼 UX

- 필수값(제목) 검증 → 에러 메시지 inline 표시
- 제출 중 버튼 disable + "저장 중..." 표시
- 성공 시 상세 페이지로 navigate
- 실패 시 에러 메시지 + 재시도 가능

## 설정

```bash
cp .env.example .env
# .env 에 Supabase URL / anon key 채우기
```

`.env` 는 `.gitignore` 포함. 배포 시 Vercel/Netlify Environment Variables에 직접 등록.

## 실행

```bash
npm install
npm run dev   # http://localhost:5173
```

## Supabase 준비

1. https://supabase.com 에서 프로젝트 생성
2. SQL Editor에서 `supabase_schema.sql` 실행
3. Project Settings → API 에서 URL과 anon key 복사 → `.env`에 채움

## 배포 (Vercel)

```bash
npm run build
# Vercel 대시보드에서 GitHub 저장소 연결 + Environment Variables 등록
```

## "이벤트 → 상태 → 렌더링" 흐름 3개 명시

1. **목록 로드**: 컴포넌트 마운트 → `useItems` useEffect → loading=true → fetch → success → ItemList 렌더링
2. **삭제**: 삭제 버튼 클릭 → `deleting=true` → API → 성공 시 `nav("/items")` → 목록 페이지 재로드
3. **폼 제출**: `submit` 이벤트 → 검증 → submitting=true → API → 성공 시 navigate / 실패 시 submitError 상태 갱신
