import { FormEvent, useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import moi from './assets/moi.webp'
import { Lang, Tag, tags, projects, path, skills, ui } from './data'

const keys = Object.keys(tags) as Tag[]

export default function App() {
  const [lang, setLang] = useState<Lang>('fr')
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [filter, setFilter] = useState<Tag | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'ko'>('idle')
  const t = ui[lang]

  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      await emailjs.sendForm('service_l6j5xvt', 'template_9ukxn9s', form, { publicKey: '9nJrezdvofbcxpfxL' })
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('ko')
    }
  }

  return (
    <>
      <nav>
        <a href="#top">Amine Laimeche</a>
        <span />
        <a href="#work">{t.work}</a>
        <a href="#contact">{t.contact}</a>
        <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>{lang === 'fr' ? 'EN' : 'FR'}</button>
        <button onClick={() => setDark(!dark)} aria-label={t.theme}>{dark ? '☀' : '☾'}</button>
      </nav>
      <header id="top">
        <div>
          <h1>{t.title}</h1>
          <p>{t.role}</p>
          <p className="links">
            <a className="main" href={`${import.meta.env.BASE_URL}cv.pdf`} download="CV_LAIMECHE_Amine.pdf">{t.cv}</a>
            <a href="https://github.com/Amine1102" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/amine-laimeche/" target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
        <img src={moi} alt="Amine Laimeche" />
      </header>
      <main>
        <section id="work">
          <h2>{t.work}</h2>
          <div className="filters">
            {[null, ...keys].map(k => (
              <button key={k ?? 'all'} aria-pressed={filter === k} onClick={() => setFilter(k)}>{k ? tags[k][lang] : t.all}</button>
            ))}
          </div>
          {projects.filter(p => !filter || p.tags.includes(filter)).map(p => (
            <article key={p.stack}>
              <h3>{p.name[lang]}</h3>
              <div>
                <p>{p.text[lang]}</p>
                <small>{p.stack}</small>
                {p.link && <p><a href={p.link} target="_blank" rel="noreferrer">{p.link.includes('apps.apple.com') ? 'App Store' : t.visit}</a></p>}
                {p.img && <img src={p.img} alt={p.name[lang]} loading="lazy" />}
              </div>
            </article>
          ))}
        </section>
        <section>
          <h2>{t.skills}</h2>
          {keys.map(k => <article key={k}><h3>{tags[k][lang]}</h3><p>{skills[k]}</p></article>)}
          <p>{t.certs}</p>
        </section>
        <section>
          <h2>{t.path}</h2>
          <ul>{path.map(s => <li key={s.title.fr}><time>{s.date}</time><span>{s.title[lang]}</span></li>)}</ul>
        </section>
        <section id="contact">
          <h2>{t.contact}</h2>
          <form onSubmit={send}>
            <label>{t.name}<input name="name" required /></label>
            <label>{t.reach}<input name="email" required /></label>
            <label>{t.msg}<textarea name="message" rows={6} required /></label>
            <button className="main" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send}</button>
            <p role="status">{status === 'ok' ? t.ok : status === 'ko' ? t.ko : ''}</p>
          </form>
        </section>
      </main>
    </>
  )
}
