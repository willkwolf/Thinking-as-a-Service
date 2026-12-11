import { useState, useEffect } from 'react'
import { CSuiteButton } from '../atoms/CSuiteButton'

export interface TopbarHeaderProps {
  onOpenIntake?: () => void
  className?: string
}

export function TopbarHeader({ onOpenIntake, className = '' }: TopbarHeaderProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY
          const direction = currentScrollY > lastScrollY ? 'down' : 'up'

          if (currentScrollY > 50) {
            setIsVisible(direction === 'up')
          } else {
            setIsVisible(true)
          }

          setLastScrollY(currentScrollY)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const visibleClass = isVisible ? 'org-topbar--visible' : 'org-topbar--hidden'
  const headerClass = ['org-topbar', visibleClass, className].filter(Boolean).join(' ')

  return (
    <header data-atomic="org-topbar" className={headerClass}>
      <a href="#problem" className="org-topbar__brand" aria-label="Thinking as a Service - Inicio">
        <span className="org-topbar__logo">Thinking as a Service</span>
      </a>

      <nav className="org-topbar__nav" aria-label="Navegación principal">
        <a href="#methodology" className="org-topbar__link">Metodología</a>
        <a href="#offer" className="org-topbar__link">Oferta</a>
        <a href="#validators" className="org-topbar__link">Validadores</a>
      </nav>

      <CSuiteButton
        variant="outline"
        onClick={onOpenIntake}
        className="org-topbar__cta"
        aria-label="Solicitar radiografía de complejidad"
      >
        Radiografía
      </CSuiteButton>
    </header>
  )
}