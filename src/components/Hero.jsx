import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const GO_CODE = `package main

import "fmt"

func ping(in, out chan string) {
    for i := 0; i < 5; i++ {
        out <- "ping"
        fmt.Println(<-in)
    }
}

func pong(in, out chan string) {
    for {
        msg := <-in
        fmt.Println(msg)
        out <- "pong"
    }
}

func main() {
    ch1 := make(chan string)
    ch2 := make(chan string)
    done := make(chan struct{})

    go pong(ch2, ch1)
    go func() {
        ping(ch1, ch2)
        done <- struct{}{}
    }()

    <-done
}`

export default function Hero() {
  const canvasRef = useRef(null)
  const [emailPopup, setEmailPopup] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('vineet.16257@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animFrameId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Go-cyan + Go-pink particles
    const colors = [
      [0, 172, 215],   // Go cyan
      [206, 50, 98],   // Go pink
    ]

    const particles = Array.from({ length: 55 }, () => {
      const c = colors[Math.floor(Math.random() * colors.length)]
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.4,
        dx: (Math.random() - 0.5) * 0.35,
        dy: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.45 + 0.08,
        color: c,
      }
    })

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${p.opacity})`
        ctx.fill()
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width)  p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })
      animFrameId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrameId)
    }
  }, [])

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-gradient" />

      <div className="container hero-layout">
        {/* Left: text */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="go-dot" />
            Available for opportunities
          </div>
          <p className="hero-greeting">// Hello, World! I&apos;m</p>
          <h1 className="hero-name">Vineet Chauhan</h1>
          <h2 className="hero-title">
            <span className="type-cursor">Senior Software Engineer</span>
          </h2>
          <p className="hero-summary">
            5+ years building scalable backend systems in{' '}
            <span className="go-keyword">Go</span> —
            microservices, gRPC, Kubernetes, and high-performance APIs.
            Currently at <span className="go-string">&quot;Rupeezy&quot;</span>,
            driving fintech infrastructure at scale.
          </p>

          <div className="hero-actions">
            <a href="#experience" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>

          <div className="hero-links">
            <a href="https://github.com/vin8299" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
            <a href="https://linkedin.com/in/vineet-chauhan-296a04184/" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <button className="social-link email-btn" onClick={() => setEmailPopup(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Email
            </button>
          </div>
        </div>

        {/* Mobile-only: phone number card */}
        <div className="hero-mobile-cards">
          <a href="tel:+918299102815" className="msc-card">
            <span className="msc-icon msc-green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14v2.92z"/>
              </svg>
            </span>
            <div>
              <p className="msc-label">Phone</p>
              <p className="msc-value">+91-8299102815</p>
            </div>
          </a>
        </div>

        {/* Right: Go code snippet */}
        <div className="hero-code-wrap">
          <div className="code-window">
            <div className="code-titlebar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="code-filename">main.go</span>
            </div>
            <pre className="code-body">
              <code>
                {GO_CODE.split('\n').map((line, i) => (
                  <GoLine key={i} line={line} lineNo={i + 1} />
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-dot" />
      </div>

      {/* Email popup */}
      {emailPopup && (
        <div className="email-overlay" onClick={() => setEmailPopup(false)}>
          <div className="email-popup" onClick={e => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setEmailPopup(false)}>✕</button>
            <div className="popup-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <p className="popup-label">Email</p>
            <p className="popup-email">vineet.16257@gmail.com</p>
            <div className="popup-actions">
              <button className="popup-btn copy-btn" onClick={copyEmail}>
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
              <a className="popup-btn send-btn" href="mailto:vineet.16257@gmail.com">
                Send Email
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function GoLine({ line, lineNo }) {
  return (
    <div className="code-line">
      <span className="line-no">{lineNo}</span>
      <span dangerouslySetInnerHTML={{ __html: syntaxHighlight(line) }} />
    </div>
  )
}

function syntaxHighlight(line) {
  const esc = line
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  // Full-line comments — return immediately, nothing else touches it
  if (esc.trimStart().startsWith('//')) {
    return `<span class="s-comment">${esc}</span>`
  }

  // Split on quoted strings so keywords are never matched inside string spans
  const parts = esc.split(/("(?:[^"\\]|\\.)*")/)
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      // Odd indices are the captured string literals
      return `<span class="s-string">${part}</span>`
    }
    // Even indices are plain code — safe to highlight
    return part
      .replace(/\b(package|import|func|var|for|go|range|defer|chan|make|close|select|struct)\b/g,
        '<span class="s-keyword">$1</span>')
      .replace(/\b(string|int|bool|error)\b/g,
        '<span class="s-type">$1</span>')
      .replace(/\b(ping|pong|main|Println|Sprintf)\b/g,
        '<span class="s-func">$1</span>')
      .replace(/\b(\d+)\b/g,
        '<span class="s-number">$1</span>')
  }).join('')
}
