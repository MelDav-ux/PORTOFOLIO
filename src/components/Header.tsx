import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [theme, setTheme] = useState('light')
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <header>
      <nav>
        <Link href="/">Accueil</Link>
        <Link href="/apropos">À propos</Link>
        <Link href="/projets">Projets</Link>
        <Link href="/contact">Contact</Link>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          {theme === 'light' ? '🌙 Sombre' : '☀️ Clair'}
        </button>
      </nav>
    </header>
  )
}
