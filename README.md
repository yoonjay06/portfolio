# Portfolio

Next.js + TypeScript 정적 사이트. 내용은 `data/` 안에서만 수정.

## 실행
```
npm install
npm run dev      # http://localhost:3000
npm run build    # out/ 에 정적 파일 생성
```

## 배포 (Vercel)
1. GitHub에 새 저장소로 push (커밋에 Claude 공동작성자 줄을 넣지 말 것)
2. vercel.com > Add New Project > 저장소 선택 > Deploy (설정 변경 불필요)
3. 이후 push 할 때마다 자동 배포

## 수정 위치
- 프로필/학력/활동/자격증/스킬: data/profile.ts (show.photo / show.gpa / show.email 로 공개 토글)
- 프로젝트: data/projects.ts (detail을 넣으면 /projects/<slug> 상세 페이지 생성)
- 디자인: app/globals.css
