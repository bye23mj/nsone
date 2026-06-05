---
name: changelog
description: 현재 세션의 변경사항을 CHANGELOG.md에 자동 기록 및 CLAUDE.md 7일 요약 업데이트
user-invocable: true
handoffs:
  - When finished, offer to commit CHANGELOG.md and CLAUDE.md
---

# Changelog Recording Skill

## Purpose

세션 종료 시 변경사항을 체계적으로 기록:
- **CHANGELOG.md**: 프롬프트 → 변경사항 → 파일 목록 (포맷화)
- **CLAUDE.md**: 7일 이내 엔트리 요약 테이블 자동 갱신

## Usage

```bash
/changelog "변경 내용 요약"
```

예시:
```bash
/changelog "API 엔드포인트 6개 구현 완료"
/changelog "POST /api/tickets 구현 및 테스트 통과"
/changelog "DB 스키마 추가 및 마이그레이션"
```

## Workflow

### Phase 1: 입력 검증
- 요약 인자 필수 (없으면 사용자에게 요청)
- 200자 이내 권장 (초과면 경고)

### Phase 2: Git 정보 수집

```bash
# 브랜치명
git branch --show-current

# 현재 시각 (KST)
TZ=Asia/Seoul date '+%Y-%m-%d %H:%M'

# 최근 커밋 변경 파일 및 라인 수
git show HEAD --stat
```

### Phase 3: 엔트리 생성

정확한 포맷 (사용자 요구사항):

```markdown
## [브랜치명] - YYYY-MM-DD HH:MM

### Prompt
> "사용자가 입력한 요약"

### Changes
- **Added**: 설명 (`파일경로`)
- **Modified**: 설명 (`파일경로`)

### Files Modified
- `파일명.ts` (+10, -2 lines)

---
```

### Phase 4: CHANGELOG.md 작성

**파일이 없으면:**
신규 생성 (헤더 포함)

**파일이 있으면:**
헤더 바로 아래에 신규 엔트리 삽입

### Phase 5: CLAUDE.md 7일 요약 갱신

CHANGELOG.md에서 최근 7일 이내 엔트리 파싱 → 마커 사이에 테이블 형식 작성

마커 없으면 CLAUDE.md 맨 끝에 자동 추가.

### Phase 6: 완료 보고

```
✅ Changelog 생성 완료!

📁 업데이트된 파일:
- CHANGELOG.md
- CLAUDE.md

커밋할 준비:
git add CHANGELOG.md CLAUDE.md
git commit -m "docs: Update changelog"
```

## Examples

### Example 1: 단일 엔드포인트

**입력:**
```
/changelog "POST /api/tickets 구현 완료"
```

**결과:**
```markdown
## [main] - 2026-06-04 16:20

### Prompt
> "POST /api/tickets 구현 완료"

### Changes
- **Added**: 티켓 생성 API (`app/api/tickets/route.ts`)
- **Added**: 서비스 레이어 (`src/server/services/ticketService.ts`)
- **Added**: 타입 정의 (`src/shared/types/index.ts`)

### Files Modified
- `app/api/tickets/route.ts` (+25, -0 lines)
- `src/server/services/ticketService.ts` (+80, -0 lines)
- `src/shared/types/index.ts` (+30, -0 lines)

---
```

### Example 2: 다중 엔드포인트

**입력:**
```
/changelog "API 엔드포인트 6개 추가 구현"
```

**결과:**
```markdown
## [main] - 2026-06-04 16:25

### Prompt
> "API 엔드포인트 6개 추가 구현"

### Changes
- **Added**: GET/PATCH/DELETE 엔드포인트 3개 (`app/api/tickets/[id]/route.ts`)
- **Added**: 완료 처리 엔드포인트 (`app/api/tickets/[id]/complete/route.ts`)
- **Added**: 순서 변경 엔드포인트 (`app/api/tickets/reorder/route.ts`)
- **Modified**: 서비스 함수 6개 추가 (`src/server/services/ticketService.ts`)
- **Modified**: 타입 및 검증 확장 (`src/shared/types/index.ts`, `src/shared/validations/ticket.ts`)

### Files Modified
- `app/api/tickets/[id]/route.ts` (+80, -0 lines)
- `app/api/tickets/[id]/complete/route.ts` (+25, -0 lines)
- `app/api/tickets/reorder/route.ts` (+45, -0 lines)
- `src/server/services/ticketService.ts` (+280, -20 lines)
- `src/shared/types/index.ts` (+50, -0 lines)
- `src/shared/validations/ticket.ts` (+60, -0 lines)

---
```

## Notes

- 포맷 준수: Prompt / Changes / Files Modified
- 마커: CLAUDE.md에 자동 추가
- git 기반: 최근 커밋에서 정보 추출
