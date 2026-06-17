import { useEffect, useRef } from 'react'
import './Education.css'

const certifications = [
  { name: 'Machine Learning', issuer: 'E & ICT Training', year: '2020' },
  { name: 'Full Stack Development', issuer: 'Coursera', year: '' },
]

const achievements = [
  { title: 'Emerging Star of the Month', icon: '⭐' },
  { title: 'Best Performer of the Month', icon: '🏆' },
]

export default function Education() {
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
    <section id="education" className="section edu-section" ref={ref}>
      <div className="container">
        <div className="fade-in">
          <p className="section-title"><span>04.</span> Education & Recognition</p>
          <div className="section-divider" />
        </div>

        <div className="edu-grid">
          <div className="edu-card fade-in">
            <div className="edu-card-icon">🎓</div>
            <div>
              <h3 className="edu-degree">B.Tech — Computer Science & Engineering</h3>
              <p className="edu-school">KNIT Sultanpur</p>
              <p className="edu-period">Jul 2016 – Oct 2020</p>
            </div>
          </div>

          <div className="certs-block fade-in">
            <h3 className="block-title">Certifications</h3>
            <div className="certs-list">
              {certifications.map(c => (
                <div key={c.name} className="cert-item">
                  <span className="cert-dot" />
                  <div>
                    <p className="cert-name">{c.name}</p>
                    <p className="cert-meta">{c.issuer}{c.year ? ` · ${c.year}` : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="achievements-block fade-in">
            <h3 className="block-title">Achievements</h3>
            <div className="achievements-list">
              {achievements.map(a => (
                <div key={a.title} className="achievement-item">
                  <span className="achievement-icon">{a.icon}</span>
                  <p className="achievement-title">{a.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
