import { useEffect, useRef } from 'react'
import './Contact.css'

const CONTACT_LINKS = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'sanjaikrishna037@gmail.com',
    href: 'mailto:sanjaikrishna037@gmail.com',
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '+91 8301830372',
    href: 'tel:+918301830372',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sanjaikrishna',
    href: 'https://linkedin.com/in/sanjaikrishna',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/sanjaikrishna',
    href: 'https://github.com/sanjaikrishna',
  },
  {
    icon: '📄',
    label: 'Resume',
    value: 'Download / View PDF',
    href: '/resume.pdf',
  },
]

export default function Contact() {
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
    <section id="contact" className="section-wrapper" ref={sectionRef}>
      <div className="section-label">04 — Contact</div>

      <div className="contact-wrapper">

        <div className="contact-intro fade-in">
          <h2 className="section-heading">
            Let's build something great together.
          </h2>
          <p>
            I'm currently open to freelance work, full-time roles, and interesting
            collaborations. Whether you have a project in mind or just want to say
            hello — my inbox is always open.
          </p>
          <div className="contact-big-email">
            <a href="mailto:sanjaikrishna037@gmail.com">
              sanjaikrishna037<br />@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-links fade-in">
          {CONTACT_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') || link.href.endsWith('.pdf') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="contact-link"
            >
              <div className="contact-link-icon">{link.icon}</div>
              <div className="contact-link-info">
                <div className="contact-link-label">{link.label}</div>
                <div className="contact-link-value">{link.value}</div>
              </div>
              <span className="contact-link-arrow">→</span>
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}
