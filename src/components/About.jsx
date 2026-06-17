import { useEffect, useRef } from 'react'
import './About.css'

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '2', label: 'Companies' },
  { value: '40%', label: 'Response Time Cut' },
  { value: '50%', label: 'User Growth' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section about-section" ref={ref}>
      <div className="container">
        <div className="fade-in">
          <p className="section-title"><span>01.</span> About Me</p>
          <div className="section-divider" />
        </div>

        <div className="about-grid">
          <div className="about-text fade-in">
            <p>
              I&apos;m a Senior Software Engineer based in Bengaluru, India, with over 5 years of
              hands-on expertise building production-grade backend systems. My primary language is
              <strong> Go</strong>, and I thrive in the areas of system design, microservices, and
              high-performance API development.
            </p>
            <p>
              At <strong>Rupeezy</strong>, I&apos;ve led the design and implementation of critical
              fintech infrastructure — from gRPC-based inter-service communication to Kubernetes
              CI/CD pipelines that keep production running reliably at scale.
            </p>
            <p>
              I believe great engineering is about more than writing code — it&apos;s about
              understanding business impact, mentoring teams, and making thoughtful architectural
              decisions that hold up under pressure.
            </p>
          </div>

          <div className="about-stats fade-in">
            {stats.map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
