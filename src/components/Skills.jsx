import { useEffect, useRef } from 'react'
import './Skills.css'

const skillGroups = [
  {
    title: 'Languages',
    icon: '{ }',
    color: 'accent',
    skills: ['Go', 'Python'],
  },
  {
    title: 'Frameworks & Tools',
    icon: '⚙',
    color: 'green',
    skills: ['Gin', 'gRPC', 'Protocol Buffers', 'ReactJS'],
  },
  {
    title: 'Databases',
    icon: '⬡',
    color: 'orange',
    skills: ['PostgreSQL', 'MySQL', 'SQL Server', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    icon: '☁',
    color: 'pink',
    skills: ['AWS (EC2, Lambda, ECR, S3, API Gateway)', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    title: 'Messaging & Streaming',
    icon: '⇄',
    color: 'accent',
    skills: ['RabbitMQ', 'NATS'],
  },
  {
    title: 'Core Concepts',
    icon: '◈',
    color: 'green',
    skills: [
      'Concurrency (goroutines, channels)',
      'Microservices',
      'System Design',
      'Distributed Systems',
      'Event-Driven Architecture',
      'High Availability',
      'Performance Optimization',
      'API Design',
    ],
  },
  {
    title: 'Monitoring',
    icon: '◎',
    color: 'orange',
    skills: ['Prometheus', 'Grafana', 'OpenTelemetry'],
  },
]

export default function Skills() {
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
    <section id="skills" className="section skills-section" ref={ref}>
      <div className="container">
        <div className="fade-in">
          <p className="section-title"><span>02.</span> Technical Skills</p>
          <div className="section-divider" />
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div key={group.title} className="skill-card fade-in" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className={`skill-card-header color-${group.color}`}>
                <span className="skill-icon">{group.icon}</span>
                <h3 className="skill-group-title">{group.title}</h3>
              </div>
              <ul className="skill-list">
                {group.skills.map(s => (
                  <li key={s} className="skill-item">
                    <span className="skill-dot" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
