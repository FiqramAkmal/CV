import { useEffect, useMemo, useState } from 'react'
import SectionTitle from './components/SectionTitle'

const API_BASE = import.meta.env.VITE_API_BASE || ''

const socialItems = [
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'github', label: 'GitHub' }
]

export default function App() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/portfolio`)
        if (!response.ok) {
          throw new Error(`Gagal memuat data (${response.status})`)
        }
        const data = await response.json()
        setPortfolio(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan tidak dikenal')
      } finally {
        setLoading(false)
      }
    }

    fetchPortfolio()
  }, [])

  const year = useMemo(() => new Date().getFullYear(), [])

  if (loading) return <p className="status">Memuat portofolio...</p>
  if (error) return <p className="status">{error}</p>
  if (!portfolio) return <p className="status">Data portofolio tidak tersedia.</p>

  return (
    <main>
      <header className="hero card">
        <img src={portfolio.hero.photo} alt={portfolio.hero.name} />
        <div>
          <p className="kicker">PROFIL PROFESIONAL</p>
          <h1>{portfolio.hero.name}</h1>
          <h3>{portfolio.hero.role}</h3>
          <p className="hero-tagline">{portfolio.hero.tagline}</p>
          <div className="hero-actions">
            <a href={portfolio.hero.resumeUrl} className="btn-primary" target="_blank" rel="noreferrer">
              Unduh CV
            </a>
            <a href={`mailto:${portfolio.contact.email}`} className="btn-secondary">
              Hubungi via Email
            </a>
          </div>
        </div>
      </header>

      <section className="card">
        <SectionTitle title="Ringkasan" />
        <p>{portfolio.about}</p>
      </section>

      <section className="card">
        <SectionTitle title="Kompetensi" subtitle="Silakan ubah daftar kompetensi pada backend/data/portfolio.json." />
        <div className="chips">
          {portfolio.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="card">
        <SectionTitle title="Proyek Terpilih" subtitle="Ganti aset visual pada frontend/public/images." />
        <div className="projects">
          {portfolio.projects.map((project) => (
            <article key={project.title} className="project-card">
              <img src={project.image} alt={project.title} loading="lazy" />
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <div className="chips">
                {project.tech.map((item) => (
                  <span key={`${project.title}-${item}`}>{item}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  Demo
                </a>
                <a href={project.repoUrl} target="_blank" rel="noreferrer">
                  Repositori
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <SectionTitle title="Kontak" />
        <ul className="contact-list">
          <li>
            Email: <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
          </li>
          {socialItems.map(({ key, label }) => (
            <li key={key}>
              {label}:{' '}
              <a href={portfolio.contact[key]} target="_blank" rel="noreferrer">
                {portfolio.contact[key]}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <small>
          © {year} {portfolio.hero.name}. Seluruh hak cipta dilindungi.
        </small>
      </footer>
    </main>
  )
}
