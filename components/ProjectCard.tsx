import Link from 'next/link';
import type { Project } from '@/data/types';

// 이름으로 색을 정해서, 이미지가 없어도 카드마다 다른 썸네일이 나오게 함
function hue(seed: string) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

export default function ProjectCard({ p }: { p: Project }) {
  const h = hue(p.slug);
  const thumb = p.image ? (
    <img className="thumb" src={p.image} alt={`${p.name} 썸네일`} />
  ) : (
    <div
      className="thumb thumb-ph"
      style={{ background: `linear-gradient(135deg, hsl(${h} 45% 32%), hsl(${(h + 40) % 360} 50% 45%))` }}
      aria-hidden="true"
    >
      <span>{p.name.replace(/\s*\(.*\)\s*$/, '')}</span>
    </div>
  );

  const body = (
    <>
      {thumb}
      <div className="card-body">
        {p.period && <p className="card-date">{p.period}</p>}
        <h3 className="card-title">{p.name}</h3>
        <p className="card-sum">{p.summary}</p>
        <p className="card-role">{p.role}</p>
        <p className="card-stack">{p.stack.join(' · ')}</p>
      </div>
    </>
  );

  // 상세 섹션이 있으면 내부 링크, 없으면 첫 외부 링크, 둘 다 없으면 그냥 카드
  if (p.sections && p.sections.length > 0) {
    return <Link href={`/projects/${p.slug}/`} className="card">{body}</Link>;
  }
  if (p.links[0]) {
    return <a href={p.links[0].url} className="card" target="_blank" rel="noreferrer">{body}</a>;
  }
  return <div className="card">{body}</div>;
}
