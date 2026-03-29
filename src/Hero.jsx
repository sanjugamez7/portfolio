import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-inner">

        <div className="hero-availability">
          <span className="dot"></span>
          Available for opportunities
        </div>

        <h1 className="hero-name">
          Sanjai<br />Krishna<span className="accent">.</span>
        </h1>

        <p className="hero-title">// Full Stack Developer</p>

        <p className="hero-tagline">
          Building scalable web applications using modern technologies
        </p>

        <div className="hero-cta">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            ↗ View Resume
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me →
          </a>
        </div>

      </div>
    </section>
  )
}