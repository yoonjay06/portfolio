import type { Profile } from './types';

// [입력 필요] 표시가 있는 값은 아직 채워지지 않은 값이야. INPUT_CHECKLIST.md 참고.
export const profile: Profile = {
  name: '윤재원',
  title: 'Software Developer',
  show: { photo: true, gpa: false, email: true }, // 처음엔 숨김 권장
  photo: '/profile.jpg',
  email: 'yjaewon1020@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/yoonjay06' },
    { label: 'Web', url: 'https://github.com/yoonjay06' },
  ],
  about: [
    '다양한 프로젝트를 통해 프론트엔드 개발, API 연동, 이슈와 PR 기반의 팀 협업을 경험했습니다. 이를 바탕으로 백엔드·데이터·보안 등 서비스의 기반이 되는 분야까지 영역을 넓혀가며, 정확성과 안정성이 중요한 금융 분야에서 믿고 쓸 수 있는 시스템을 만드는 개발자로 성장하고자 합니다.',
  ],
  education: [
    {
      school: '동국대학교',
      major: '정보통신공학과',
      period: '2026.03 ~ 재학 중',
      gpa: '[입력 필요] 0.00 / 4.5',
      note: ['전체 평점: 비공개', '전공 평점: 비공개'],
    },
  ],
  // 아래 두 섹션은 항목을 적으면 화면에 나타나고, 비어 있으면 숨겨짐. 형식은 activities와 동일.
  // 예: { name: '회사/기관명', role: '직무', period: '2026.01 ~ 2026.02', desc: ['한 일 1', '한 일 2'] }
  experience: [],
  training: [],
  activities: [
    {
      name: '동국대학교 멋쟁이사자처럼 14기',
      role: '프론트엔드 트랙',
      period: '2026.03 ~ 2026.12',
      desc: [
        '심바톤 — 혼놀 장소 추천 서비스 \'Soload\' 개발(지도 마커·장소 팝업 UI), 4인 팀',
        '중앙 해커톤 — \'카페비서\' 개발(프론트엔드·급여/설정/분석 백엔드), 오픈트랙 입상',
        '가을 대동제 공식 사이트 — 지도 섹션 총괄, 캠퍼스 3D 지도(Blender 모델링·glb 최적화·부스 등불 연출) 개발, 축제 3일간 사용자 5,202명',
        '4호선톤 — \'오등급\' 개발(전형 DB·서술 분석 모델 등 백엔드·데이터)',
      ],
    },
    {
      name: 'PRIDE (백엔드 스터디)',
      role: '개설 · 운영 · 진행',
      period: '2026.07 ~',
      desc: [
        '백엔드 스터디를 직접 개설해 4인(진행자 1명, 참여자 3명)으로 운영',
        'Python·Git부터 Django/DRF, API 명세, Docker·배포까지 16주 커리큘럼 설계',
      ],
    },
  ],
  awards: [
    {
      name: '멋쟁이사자처럼 대학 14기 중앙 해커톤 오픈트랙 입상',
      org: '멋쟁이사자처럼',
      date: '2026',
    },
  ],
  certifications: [
    { name: 'SQLD (준비 중)', org: '한국데이터산업진흥원', date: '2027.03 목표' },
  ],
  skills: [
    { category: 'Language', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Swift', 'HTML/CSS'] },
    { category: 'Frontend', items: ['React', 'Vite', 'styled-components', 'Zustand', 'Axios', 'react-three-fiber (3D)'] },
    { category: 'Backend', items: ['Spring Boot', 'Django REST Framework', 'JPA', 'Flyway'] },
    { category: 'Database', items: ['PostgreSQL'] },
    { category: 'Data & 3D', items: ['scikit-learn', 'Blender', 'glTF 최적화'] },
    { category: 'AI', items: ['OpenAI API'] },
    { category: 'Tools', items: ['Git', 'GitHub (Fork · Issue · PR 기반 협업)'] },
  ],
};
