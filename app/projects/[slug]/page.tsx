import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import ThemeToggle from '@/components/ThemeToggle';

export function generateStaticParams() {
  return projects.filter((p) => p.sections && p.sections.length > 0).map((p) => ({ slug: p.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p || !p.sections || p.sections.length === 0) notFound();

  const meta = [p.role, p.team, p.period].filter(Boolean);

  return (
    <main className="wrap case" style={{ maxWidth: 860 }}>
      <ThemeToggle />
      <Link href="/" className="back">← 돌아가기</Link>
      <h1>{p.name}</h1>
      <p className="meta">
        {meta.join(' · ')}
        {p.links.map((l) => (
          <span key={l.label}>{meta.length > 0 || l !== p.links[0] ? ' · ' : ''}<a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></span>
        ))}
      </p>
      {p.image && <img className="case-hero" src={p.image} alt={`${p.name} 대표 이미지`} />}
      <p className="case-summary">{p.summary}</p>

      {p.sections.map((s) => (
        <section key={s.title} className="case-sec">
          <h2>{s.title}</h2>
          {typeof s.body === 'string' ? (
            <p>{s.body}</p>
          ) : (
            <ul>
              {s.body.map((it, i) => (
                <li key={i}>
                  {typeof it === 'string' ? it : (
                    <>
                      <b>{it.label}</b>: {it.text}
                      {it.sub && (
                        <ul className="sub">
                          {it.sub.map((x, j) => <li key={j}>{x}</li>)}
                        </ul>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="case-sec">
        <h2>Tech Stack | 기술 스택</h2>
        <div className="chips">
          {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>
      </section>
    </main>
  );
}
