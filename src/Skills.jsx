import { useEffect, useRef } from 'react'
import './Skills.css'

const SKILLS = [
  { icon: '⚛️', label: 'React.js'    },
  { icon: '🟢', label: 'Node.js'     },
  { icon: '🚂', label: 'Express.js'  },
  { icon: '🍃', label: 'MongoDB'     },
  { icon: '🐍', label: 'Django'      },
  { icon: '🔗', label: 'REST APIs'   },
  { icon: '🐙', label: 'Git & GitHub'},
  { icon: '🐳', label: 'Docker'      },
  { icon: '☁️', label: 'AWS Basics'  },
  { icon: '🎨', label: 'CSS / HTML'  },
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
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
    <section id="skills" className="section-wrapper" ref={sectionRef}>
      <div className="section-label">02 — Skills</div>
      <h2 className="section-heading">Technologies I work with.</h2>

      <div className="skills-grid">
        {SKILLS.map(skill => (
          <div className="skill-pill fade-in" key={skill.label}>
            <span className="skill-icon">{skill.icon}</span>
            {skill.label}
          </div>
        ))}
      </div>
    </section>
  )
}