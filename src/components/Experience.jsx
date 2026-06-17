import { useEffect, useRef, useState } from 'react'
import './Experience.css'

const jobs = [
  {
    company: 'Rupeezy',
    role: 'Senior Software Developer (SDE III)',
    period: 'Jul 2024 – Present',
    location: 'Bengaluru, India',
    current: true,
    highlights: [
      'Managed and automated Kubernetes deployments across multiple environments using CI/CD pipelines, ensuring scalable, reliable, and consistent production operations.',
      'Developed and integrated a gRPC-based inter-service communication system using Protocol Buffers, enabling efficient, type-safe, low-latency data exchange across microservices.',
      'Implemented concurrent bulk data insertion using Go routines and channels, processing large datasets in parallel chunks with controlled concurrency limits for high throughput.',
      'Mentoring junior developers to uphold coding standards and foster professional growth.',
    ],
    tags: ['Go', 'gRPC', 'Kubernetes', 'CI/CD', 'Goroutines'],
  },
  {
    company: 'Rupeezy',
    role: 'Senior Software Developer (SDE II)',
    period: 'Jul 2023 – Jun 2024',
    location: 'Bengaluru, India',
    current: false,
    highlights: [
      'Engineered a digital partner program from architecture to execution, contributing to a 10% revenue increase.',
      'Engineered a payment workflow integrating Razorpay APIs for single and recurring (mandate-based) transactions, with callback handling, idempotency, and fault-tolerant flows.',
      'Leveraged Redis as a high-performance caching layer, reducing response times and improving system throughput.',
      'Built ReactJS dashboards and admin interfaces for financial data visualization and workflow management.',
      'Integrated REST APIs and WebSockets to stream live price data on interactive charts.',
    ],
    tags: ['Go', 'Razorpay', 'Redis', 'ReactJS', 'WebSockets'],
  },
  {
    company: 'Rupeezy',
    role: 'Software Engineer',
    period: 'Jul 2022 – Jun 2023',
    location: 'Bengaluru, India',
    current: false,
    highlights: [
      'Built an authentication and authorization system with JWT and SSO, improving security.',
      'Developed a referral program from scratch, leading to a 50% increase in user onboarding.',
      'Implemented complex SQL procedures, improving API response time by 30%.',
      'Utilized Go concurrency with goroutines for scalable services, reducing response time by 40%.',
      'Created AWS Lambda functions to optimize one-time computations and reduce API load.',
    ],
    tags: ['Go', 'JWT', 'SSO', 'SQL', 'AWS Lambda'],
  },
  {
    company: 'IndiaMart',
    role: 'Software Developer',
    period: 'Dec 2020 – Jun 2022',
    location: 'Noida, India',
    current: false,
    highlights: [
      'Optimized system architecture from nightly batch processes to real-time processing, boosting user retention by 20%.',
      'Migrated physical servers to Google Cloud Platform, ensuring a smooth transition.',
      'Built Golang consumers for RabbitMQ, reducing response time by 50%.',
      'Integrated with third-party APIs for email delivery using SendGrid.',
      'Designed APIs in Go for filter management, improving UX and system efficiency.',
    ],
    tags: ['Go', 'RabbitMQ', 'GCP', 'SendGrid'],
  },
]

export default function Experience() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const job = jobs[active]

  return (
    <section id="experience" className="section exp-section" ref={ref}>
      <div className="container">
        <div className="fade-in">
          <p className="section-title"><span>03.</span> Work Experience</p>
          <div className="section-divider" />
        </div>

        <div className="exp-layout fade-in">
          <div className="exp-tabs">
            {jobs.map((j, i) => (
              <button
                key={i}
                className={`exp-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="exp-tab-company">{j.company}</span>
                <span className="exp-tab-period">{j.period.split('–')[0].trim()}</span>
              </button>
            ))}
          </div>

          <div className="exp-detail">
            <div className="exp-header">
              <div>
                <h3 className="exp-role">{job.role}</h3>
                <p className="exp-company-period">
                  <span className="exp-company-name">@ {job.company}</span>
                  <span className="exp-separator">·</span>
                  <span className="exp-period">{job.period}</span>
                  {job.current && <span className="badge current-badge">Current</span>}
                </p>
                <p className="exp-location">{job.location}</p>
              </div>
            </div>

            <ul className="exp-highlights">
              {job.highlights.map((h, i) => (
                <li key={i} className="exp-highlight-item">
                  <span className="exp-arrow">▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="exp-tags">
              {job.tags.map(t => (
                <span key={t} className="badge exp-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
