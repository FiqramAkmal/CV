import { useEffect, useState } from 'react'
import SectionTitle from './components/SectionTitle'

const API_BASE = import.meta.env.VITE_API_BASE || ''

export default function App() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/portfolio`)
        const data = await response.json()
        setPortfolio(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchPortfolio()
  }, [])

  if (loading) return <p className="status">Loading...</p>
  if (!portfolio) return <p className="status">Gagal memuat data portfolio.</p>

  return (
    <main>
      <header className="hero">
        <img src={portfolio.hero.photo} alt={portfolio.hero.name} />
        <div>
          <p className="kicker">Portfolio</p>
          <h1>{portfolio.hero.name}</h1>
          <h3>{portfolio.hero.role}</h3>
          <p>{portfolio.hero.tagline}</p>
          <a href={portfolio.hero.resumeUrl} className="btn-primary">
            Lihat CV
          </a>
        </div>
      </header>

      <section>
        <SectionTitle title="Tentang Saya" />
        <p>{portfolio.about}</p>
      </section>

      <section>
        <SectionTitle title="Skills" />
        <div className="chips">
          {portfolio.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Project Pilihan" subtitle="Tinggal ganti gambar di folder public/images." />
        <div className="projects">
          {portfolio.projects.map((project) => (
            <article key={project.title} className="project-card">
              <img src={project.image} alt={project.title} />
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <div className="chips">
                {project.tech.map((item) => (
                  <span key={`${project.title}-${item}`}>{item}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.demoUrl}>Demo</a>
                <a href={project.repoUrl}>Repository</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Kontak" />
        <ul className="contact-list">
          <li>Email: {portfolio.contact.email}</li>
          <li>
            LinkedIn: <a href={portfolio.contact.linkedin}>{portfolio.contact.linkedin}</a>
          </li>
          <li>
            GitHub: <a href={portfolio.contact.github}>{portfolio.contact.github}</a>
          </li>
        </ul>
      </section>
    </main>
  )
}
