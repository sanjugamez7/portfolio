import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p>Designed &amp; Built by <span>Sanjai Krishna</span></p>
      <p>© {new Date().getFullYear()} — All rights reserved</p>
    </footer>
  )
}