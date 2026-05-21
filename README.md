# 내 계좌 위험도 테스트

돈길 무료 카카오톡방 유입용 모바일 퍼스트 자가진단 웹서비스입니다.

- 질문 10개 → 점수 합산 → 5단계 결과 (안전 ~ 터지기 직전)
- 결과 화면에서 카카오톡 오픈채팅방 입장 CTA 노출
- 로그인 / 회원가입 / DB / 결제 없음
- Vercel 배포 가능 (Next.js App Router 기반 정적 출력)

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS v4

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 빌드

```bash
npm run build
npm run start
```

## 주요 파일

- `app/page.tsx` — 인트로 / 퀴즈 / 결과 단일 페이지
- `app/data.ts` — 질문 10개, 결과 5종, 점수 계산 로직
- `app/layout.tsx` — 메타데이터, 다크 테마, 모바일 뷰포트
- `app/globals.css` — 전역 스타일

## 배포

Vercel에 GitHub 레포를 연결하면 자동 배포됩니다. 추가 환경 변수 없음.

## 안내

본 콘텐츠는 투자 조언이 아니라 자기진단용 콘텐츠입니다. 투자 판단과 그 책임은 본인에게 있습니다.
