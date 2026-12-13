# 우리 사업장 바로알기 — 신버전 UI · 직원 교육영상(7분 8초) · 모바일 맞춤

`woori-demo.vercel.app`의 **2026.12.12. 신버전 화면(딥 틸 색상 · 하단 탭바)** 을 그대로 가져와 세 가지를 반영한 배포용 사본입니다.

1. **직원 교육영상 교체** — 홈·교육영상 화면의 영상을 7분 8초 직원 교육영상(`assets/edu/woori-staff-edu-7m8s.mp4`, 13쪽)으로 바꾸고, 표기를 `직원 교육영상 · 7분 8초 · 13쪽`으로 통일했습니다. 옛 `사업주 교육영상 · 4분 27초 · 14장면` 표기와 `woori-edu-4m27s` 파일은 남기지 않았습니다.
2. **자막 1겹** — 7분 8초 영상에는 영상에 새겨진 자막이 없습니다. 영상 위 WebVTT 자막(`<track … default>`, 99개 구간) **한 겹만** 기본으로 켭니다.
   - ‘화면 자막 켜기’ → 영상 위 자막을 끄고 큰 화면 자막 패널로 한 겹만 보여 줍니다(두 겹이 되는 순간 없음).
   - ‘전체 대본 펼치기’ → 13쪽 대본이 펼쳐지고, 쪽을 누르면 그 시각부터 재생됩니다.
3. **모바일 맞춤** — `assets/app/site.css`에 `@media (max-width: 600px)` 규칙을 더했습니다.
   - 홈 상단 여백·제목 크기(`clamp(26px, 6.5vw, 34px)`)·본문(15.5px) 축소
   - 영상은 `object-fit: contain`으로 테두리·글씨가 잘리지 않음
   - 390×844·320×640에서 가로 넘침 0

## 구성

```
index.html      홈 · 사전진단 · 표준서식 · 안내문·서식 · 대행기관 · FAQ · 이용방법 · 공지 … (SPA)
video.html      /video — 7분 8초 직원 교육영상 · 13쪽 대본 · 5단계 정리
calc.html       /calc — 보험료 모의계산
basis.html      /basis — 개정내용
assets/app/     content.css · site.css · data.js · engine.js · app.js · 소개영상(34초)
assets/         nuri-tools.css · nuri-video.css · nuri-video.js · qa-toast.js · nuri-calc.js · basis.js
assets/edu/     7분 8초 직원 교육영상(mp4) · 포스터 · WebVTT 자막
assets/intro/   링크 미리보기 이미지
handouts/       사업주 안내문 PDF · 전환 점검표 PDF
checklist.xlsx  전환 점검표 엑셀
vercel.json     cleanUrls + rewrites(/video · /calc · /basis 는 정적 페이지, 나머지는 index.html)
```

## 배포

Vercel에 이 폴더를 올리면 `vercel.json`의 rewrite대로 동작합니다. 정적 파일이 먼저 열리고, 나머지 주소는 `index.html`(SPA)로 갑니다.

- `/` `/quiz` `/quiz/1`~`/quiz/9` `/result` `/forms` `/guide` `/agency` `/how` `/faq` `/notice` `/privacy` `/info` `/worker` `/consult` `/handouts` `/tools/photo-prep/`
- 정적: `/video` `/calc` `/basis`
- 파일: `/assets/…` `/handouts/…` `/checklist.xlsx` `/favicon.svg` `/robots.txt` `/sitemap.xml`

## 검증 (2026.12.13. Playwright · Chromium)

- 390×844 · 1280×800 · 320×640에서 홈·교육영상: 콘솔 오류 0, 페이지 오류 0, 자산 404 0, 가로 넘침 0
- 영상 길이 428.5초(7:08), WebVTT 99구간, 기본 재생 상태에서 `showing` 트랙 1개(자막 한 겹)
- ‘화면 자막 켜기’ → 트랙 0개 + 패널 1겹, ‘전체 대본’ 13쪽 펼침/접힘 정상
- 20개 주소 전수 확인: 오류·404·넘침 0

> 개인이 만든 교육·시연용 화면이며 근로복지공단 공식 서비스가 아닙니다. 월 보수 80만 원 등 금액과 기한은 2026.12.10. 기준 입법예고안(시행령안·미공포)이며, 확정 시행령 공포 후 다시 확인해야 합니다.
