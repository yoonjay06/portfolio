import Link from 'next/link';
import type { Project } from '@/data/types';

export default function ProjectItem({ p }: { p: Project }) {
  return (
    <div className="item">
      <div className="row">
        <h3>
          {p.detail ? <Link href={`/projects/${p.slug}/`}>{p.name}</Link> : p.name}
        </h3>
        <span className="meta">{p.period}</span>
      </div>
      <div className="meta">
        <span className="role">{p.role}</span> · {p.team}
        {p.links.map((l) => (
          <span key={l.label}> · <a href={l.url}>{l.label}</a></span>
        ))}
      </div>
      <p style={{ margin: '6px 0' }}>{p.summary}</p>
      <ul>
        {p.highlights.map((h) => (
          <li key={h.label}><b>{h.label}</b>: {h.text}</li>
        ))}
      </ul>
      <div className="stack"><b>Tech Stack</b>: {p.stack.join(', ')}</div>
    </div>
  );
}
