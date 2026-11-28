export type Link = { label: string; url: string };

export type Profile = {
  name: string;
  title: string;
  /** false로 두면 해당 항목은 사이트에 표시되지 않음 */
  show: { photo: boolean; gpa: boolean; email: boolean };
  photo: string; // public/ 기준 경로
  email: string;
  links: Link[];
  about: string[];
  education: {
    school: string;
    major: string;
    period: string;
    gpa: string; // 예: "3.xx / 4.5"
    note?: string | string[];
  }[];
  activities: { name: string; role: string; period: string; desc: string | string[] }[];
  /** 비어 있으면(=[]) 섹션 전체가 화면에서 숨겨짐 */
  experience: { name: string; role: string; period: string; desc: string | string[] }[];
  training: { name: string; role: string; period: string; desc: string | string[] }[];
  awards: { name: string; org: string; date: string }[];
  certifications: { name: string; org: string; date: string }[];
  skills: { category: string; items: string[] }[];
};

/** 상세 페이지의 한 섹션. title은 "English | 한국어" 형식으로 적는다. */
export type SectionItem = string | { label: string; text: string; sub?: string[] };
export type Section = {
  title: string; // 예: "My Contribution | 담당 역할"
  body: string | SectionItem[]; // 문자열이면 문단, 배열이면 글머리표 목록
};

export type Project = {
  slug: string;
  name: string;
  role: string; // 카드에 한 줄로 표시 (예: "프론트엔드 · 백엔드")
  period: string; // 비워두면 카드에 표시되지 않음
  team: string; // 비워두면 표시되지 않음
  links: Link[];
  summary: string;
  /** 카드 썸네일 / 상세 상단 이미지 (public/ 기준 경로). 없으면 자동 그라데이션 */
  image?: string;
  stack: string[];
  /** 있으면 /projects/[slug] 상세 페이지가 만들어지고 카드가 그쪽으로 연결됨 */
  sections?: Section[];
  /** @deprecated 예전 카드 형식용. 새 형식에서는 sections를 사용 */
  highlights: { label: string; text: string }[];
  /** @deprecated 예전 상세 형식용. 새 형식에서는 sections를 사용 */
  detail?: {
    problem: string;
    design: string;
    mine: string;
    result: string;
    retrospective: string;
  };
  /** true면 가짜 값. 입력 후 지울 것 */
  dummy?: boolean;
};
