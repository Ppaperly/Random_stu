# 오늘의 랜덤 뽑기

사용자가 직접 항목을 등록하고 그중 하나를 무작위로 뽑는 반응형 웹앱입니다. 항목과 최근 결과는 브라우저 `localStorage`에 저장되므로 새로고침해도 유지됩니다.

## 주요 기능

- 항목 추가, 중복 방지, 개별/전체 삭제
- 1.8초 롤링 애니메이션과 랜덤 추첨 결과
- 최근 결과 최대 10개 및 추첨 시간 기록
- 모바일/PC 반응형 UI와 키보드·스크린 리더 접근성
- 모션 감소 설정(`prefers-reduced-motion`) 지원

## 실행 방법

Node.js 20 이상을 설치한 뒤 프로젝트 폴더에서 아래 명령을 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시된 로컬 주소(기본값 `http://localhost:5173`)를 브라우저에서 엽니다.

## 프로덕션 빌드

```bash
npm run build
npm run preview
```

빌드 결과물은 `dist` 폴더에 생성됩니다.

## 기술 스택

React, Vite, TypeScript, Tailwind CSS, lucide-react
