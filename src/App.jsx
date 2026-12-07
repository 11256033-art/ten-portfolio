import { useEffect, useState } from 'react';
import { content, links, photo, asset, certFiles, trainings } from './data';
import './App.css';

const ids = ['home', 'about', 'projects', 'exp', 'certs', 'contact'];

function Typing({ words }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    const id = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI(i + 1); }
    }, !del && n === w.length ? 1400 : del ? 30 : 70);
    return () => clearTimeout(id);
  }, [n, del, i, words]);
  return <span className="typing">{words[i % words.length].slice(0, n)}<i /></span>;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'zh'; } catch { return 'zh'; }
  });
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState(null);
  const t = content[lang];
  const L = (v) => (typeof v === 'string' ? v : v[lang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    document.title = lang === 'zh' ? '林冠益 Ten｜個人網站' : 'Guan-Yi Lin (Ten) | Portfolio';
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
  }, [lang]);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setBox(null);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const Img = ({ src, alt = '' }) => (
    <button className="thumb" onClick={() => setBox(asset(src))} aria-label={alt || 'zoom'}>
      <img src={asset(src)} alt={alt} loading="lazy" />
    </button>
  );

  return (
    <>
      <header className="nav">
        <a className="logo" href="#home"><span>T</span>en</a>
        <button className="burger" aria-label="menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {ids.map((id) => <a key={id} href={`#${id}`}>{t.nav[id]}</a>)}
          <button className="lang" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>{t.langBtn}</button>
        </nav>
      </header>

      <section id="home" className="heroWrap">
        <div className="blob b1" /><div className="blob b2" />
        <div className="hero">
          <div className="hero-text">
            <p className="hello">{t.hero.hello}</p>
            <h1>{t.hero.name}<small>（{t.hero.nick}）</small></h1>
            <p className="role"><Typing key={lang} words={t.hero.roles} /></p>
            <p className="desc">{t.hero.desc}</p>
            <div className="btns">
              <a className="btn primary" href="#projects">{t.hero.b1}</a>
              <a className="btn ghost" href="#contact">{t.hero.b2}</a>
            </div>
            <div className="stats">
              {t.hero.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
            </div>
          </div>
          <div className="hero-img">
            <img src={photo(3)} alt="Ten" />
            {t.hero.badges.map((b, i) => <span key={b} className={`badge bd${i}`}>{b}</span>)}
          </div>
        </div>
        <a className="scroll" href="#about">{t.hero.scroll} ↓</a>
      </section>

      <div className="quoteRow"><p className="quote">{t.quote}</p></div>

      <section id="about" className="sec">
        <h2>{t.about.title}</h2>
        <div className="about reveal">
          <div className="gallery">
            <img src={photo(1)} alt="" />
            <img src={photo(2)} alt="" />
          </div>
          <div>
            {t.about.p.map((x, i) => <p key={i}>{x}</p>)}
            <dl className="facts">
              {t.about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <h3 className="sub">{t.skillTitle}</h3>
            <div className="chips">{t.skills.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="projects" className="sec alt">
        <h2>{t.projects.title}</h2>
        <p className="note">{t.projects.note}</p>
        <div className="grid reveal">
          {t.projects.items.map((p) => (
            <article key={p.name} className="card">
              <span className="tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <a href={p.url} target="_blank" rel="noreferrer">{t.projects.view} →</a>
            </article>
          ))}
        </div>
      </section>

      <section id="exp" className="sec">
        <h2>{t.exp.title}</h2>
        <div className="timeline">
          {t.exp.items.map((it) => (
            <div key={it.title} className="tl reveal">
              <span className="dot" />
              <time>{it.date}</time>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
              <div className="imgs">{it.imgs.map((s) => <Img key={s} src={s} alt={it.title} />)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="certs" className="sec alt">
        <h2>{t.certs.title}</h2>
        <div className="grid reveal">
          {certFiles.map((c) => (
            <div key={c.en} className="card cert">
              <h3>{c[lang]}</h3>
              <p>{L(c.org)}</p>
              {c.pdf && <a href={asset(`certs/${c.pdf}`)} target="_blank" rel="noreferrer">{t.certs.open} →</a>}
              {c.img && <button className="linkbtn" onClick={() => setBox(asset(c.img))}>{t.certs.open} →</button>}
            </div>
          ))}
        </div>
        <h3 className="sub">{t.certs.trainTitle}</h3>
        <div className="chips reveal">
          {trainings.map(([f, zh, en]) => <span key={f}>{lang === 'zh' ? zh : en}</span>)}
        </div>
      </section>

      <section id="contact" className="sec center">
        <h2>{t.contact.title}</h2>
        <p>{t.contact.lead}</p>
        <div className="contacts">
          <a href={`mailto:${links.emailSchool}`}><b>{t.contact.school}</b>{links.emailSchool}</a>
          <a href={`mailto:${links.emailPrivate}`}><b>{t.contact.priv}</b>{links.emailPrivate}</a>
          <a href={links.github} target="_blank" rel="noreferrer"><b>GitHub</b>11256033-art</a>
          <a href={links.ig} target="_blank" rel="noreferrer"><b>{t.contact.ig}</b>@sharing_somelove</a>
        </div>
      </section>

      <footer>{t.footer}</footer>

      {box && (
        <div className="lightbox" onClick={() => setBox(null)}>
          <img src={box} alt="" />
          <button aria-label="close">×</button>
        </div>
      )}
    </>
  );
}
