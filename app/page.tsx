import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ThemeToggle from '@/components/ThemeToggle';

const GithubIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export default function Home() {
  const p = profile;
  const iconLinks = p.links.filter((l) => /github|linkedin/i.test(l.label));
  const textLinks = p.links.filter((l) => !/github|linkedin/i.test(l.label));

  return (
    <main className="wrap">
      <ThemeToggle />

      <header className="top">
        <div>
          <h1>{p.name}</h1>
          <p className="subtitle">{p.title}</p>
        </div>
        <div className="contact">
          {iconLinks.length > 0 && (
            <div className="icons">
              {iconLinks.map((l) => (
                <a key={l.label} href={l.url} className="icon" aria-label={l.label} target="_blank" rel="noreferrer">
                  {/github/i.test(l.label) ? <GithubIcon /> : <LinkedinIcon />}
                </a>
              ))}
            </div>
          )}
          {p.show.email && <p><span className="meta">Email: </span><b>{p.email}</b></p>}
          {textLinks.map((l) => (
            <p key={l.label}>
              <span className="meta">{l.label}: </span>
              <a href={l.url} target="_blank" rel="noreferrer"><b>{l.url}</b></a>
            </p>
          ))}
        </div>
      </header>

      <section>
        <h3>About Me</h3>
        <div className={p.show.photo ? 'about' : 'about no-photo'}>
          {p.show.photo && <img className="profile-img" src={p.photo} alt={`${p.name} 사진`} />}
          <div>{p.about.map((t, i) => <p key={i}>{t}</p>)}</div>
        </div>
      </section>

      <section>
        <h3>Education</h3>
        {p.education.map((e) => (
          <div className="row2" key={e.school}>
            <div className="det">
              <h4>{e.school}</h4>
              <p><b>{e.major}</b></p>
              <p className="meta">{e.period}</p>
            </div>
            <ul>
              {p.show.gpa && <li>평점: {e.gpa}</li>}
              {(Array.isArray(e.note) ? e.note : e.note ? [e.note] : []).map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        ))}
      </section>

      {p.experience.length > 0 && (
        <section>
          <h3>Experience</h3>
          {p.experience.map((a) => (
            <div className="row2" key={a.name + a.period}>
              <div className="det">
                <h4>{a.name}</h4>
                <p><b>{a.role}</b></p>
                <p className="meta">{a.period}</p>
              </div>
              <ul>{(Array.isArray(a.desc) ? a.desc : [a.desc]).map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          ))}
        </section>
      )}

      {p.training.length > 0 && (
        <section>
          <h3>Training</h3>
          {p.training.map((a) => (
            <div className="row2" key={a.name + a.period}>
              <div className="det">
                <h4>{a.name}</h4>
                <p><b>{a.role}</b></p>
                <p className="meta">{a.period}</p>
              </div>
              <ul>{(Array.isArray(a.desc) ? a.desc : [a.desc]).map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          ))}
        </section>
      )}

      <section>
        <h3>Projects</h3>
        <div className="cards">
          {projects.map((pr) => <ProjectCard key={pr.slug} p={pr} />)}
        </div>
      </section>

      <section>
        <h3>Activities</h3>
        {p.activities.map((a) => (
          <div className="row2" key={a.name}>
            <div className="det">
              <h4>{a.name}</h4>
              <p><b>{a.role}</b></p>
              <p className="meta">{a.period}</p>
            </div>
            <ul>{(Array.isArray(a.desc) ? a.desc : [a.desc]).map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        ))}
      </section>

      <section>
        <h3>Awards &amp; Certifications</h3>
        <div className="row2">
          <div className="det"><h4>Awards</h4></div>
          <ul>
            {p.awards.map((a) => (
              <li key={a.name}><b>{a.name}</b> · {a.org} · <span className="meta">{a.date}</span></li>
            ))}
          </ul>
        </div>
        <div className="row2">
          <div className="det"><h4>Certifications</h4></div>
          <ul>
            {p.certifications.map((a) => (
              <li key={a.name}><b>{a.name}</b> · {a.org} · <span className="meta">{a.date}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h3>Skills</h3>
        {p.skills.map((s) => (
          <div className="row2" key={s.category}>
            <div className="det"><h4>{s.category}</h4></div>
            <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </section>

      <footer>© {new Date().getFullYear()} {p.name}</footer>
    </main>
  );
}
