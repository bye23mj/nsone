# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

순수 HTML/CSS/jQuery로 구성된 정적 웹 UI 실습 프로젝트. 빌드 시스템, 패키지 매니저, 서버 없음.

- **Stack**: Vanilla HTML + CSS + jQuery 3.7.1 (CDN)
- **Language**: Korean UI

## Running

빌드 불필요. 브라우저에서 직접 파일 열기:

```
open inout.html
open input_display.html
```

## Architecture

### inout.html — 입력값 삭제/복구

- 단일 `rows` 배열로 전체 상태 관리 (`{id, value, deleted}`)
- 삭제는 실제 제거가 아니라 `deleted: true` 플래그 전환 → 복구 가능
- `render()` 호출 시 전체 목록을 다시 그림 (가상 DOM 없음)
- **한국어 IME 처리**: `compositionstart/compositionend`로 조합 중 Enter 오입력 방지 (`keydown` + `keyup` 분리)

### input_display.html — 입력값 출력기

- inout.html의 단순화 버전: 추가/전체초기화만 존재, 복구 없음
- `keypress` 이벤트 사용 (IME 조합 처리 없음 — 한국어 Enter 오작동 가능)

## Language Rules

- 코드·변수명·git 커밋: **English**
- 사용자 응답·설명: **Korean**
- 에러 메시지는 원문 유지, 원인은 한국어로 설명

## Meta Rules

**반복 이슈**: 재시도 전에 소스를 먼저 읽고 근본 원인을 파악한다.

**세션 재시작 후**: 이 파일을 먼저 다시 읽어 프로젝트 컨텍스트를 복원한다.

## Guardrails

### Git

- `git push --force`, `git reset --hard`, `git commit --no-verify` 금지
- 자동 커밋·푸시 금지 — 항상 명시적 요청 대기
