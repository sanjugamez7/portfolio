import { useEffect, useRef } from 'react'
import './Project.css'

const PROJECTS = [
  {
    num: '001',
    title: 'AI-Powered Medicine Shopping Platform',
    desc:
      'An intelligent e-commerce platform for purchasing medicines online. Features AI-driven drug recommendations, alternative medicine suggestions, and prescription validation — making healthcare more accessible and informed.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'REST API', 'AI/ML'],
    type: 'Full Stack',
    github: 'https://github.com/sanjugamez7/ai-medicine-platform.git',
  },
  {
    num: '002',
    title: 'Job Portal System',
    desc:
      'A full-featured recruitment platform connecting candidates with employers. Includes job listings, resume uploads, applicant tracking, and real-time notifications — streamlining the entire hiring process end to end.',
    stack: ['Django', 'Python', 'PostgreSQL', 'REST API'],
    type: 'Full Stack',
    github: null,
  },
  {
    num: '003',
    title: 'Echo Music Player App',
    desc:
      'A sleek, feature-rich music player application with playlist management, audio visualisation, and seamless streaming. Built in Flutter with a focus on smooth UX across devices.',
    stack: ['Flutter'],
    type: 'Full Stack',
    github: null,
  },
]

function ProjectCard({ project }) {
  return (
    <div className="project-card fade-in">
      <span className="project-num">{project.num}</span>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.desc}</p>

      <div className="project-stack">
        {project.stack.map(tag => (
          <span className="stack-tag" key={tag}>{tag}</span>
        ))}
      </div>

      <div className="project-footer">
        <span className="project-type">{project.type}</span>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            ↗ GitHub
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150)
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
    <section id="projects" className="section-wrapper" ref={sectionRef}>
      <div className="section-label">03 — Projects</div>
      <h2 className="section-heading">Things I've built.</h2>

      <div className="projects-grid">
        {PROJECTS.map(project => (
          <ProjectCard project={project} key={project.num} />
        ))}
      </div>
    </section>
  )
}
