import { useEffect, useRef } from 'react'
import './About.css'

const STATS = [
  { number: '3+',  label: 'Projects Shipped'   },
  { number: '5+',  label: 'Technologies'        },
  { number: '∞',   label: 'Lines of Code'       },
  { number: '1st', label: 'Principles Always'   },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-wrapper" ref={sectionRef}>
      <div className="section-label">01 — About</div>

      <div className="about-grid">
        <div className="about-text fade-in">
          <h2 className="section-heading">
            Crafting digital experiences from idea to deployment.
          </h2>
          <p>
            I'm a passionate Full Stack Developer who loves turning complex problems
            into clean, elegant solutions. My journey in software development is
            driven by curiosity — I'm constantly exploring new technologies and
            architectural patterns to build better products.
          </p>
          <p>
            From designing intuitive UIs to engineering robust backend systems, I
            bring a holistic perspective to every project. I've worked on real-world
            applications spanning healthcare, recruitment, and entertainment — always
            prioritising performance, scalability, and user experience.
          </p>
        </div>

        <div className="about-stats fade-in">
          {STATS.map(stat => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}