import { useEffect, useRef, useState } from 'react';
import type { IcebergLayerId } from '../../content/site';
import { useI18n } from '../../hooks/useI18n';
import { scrollToSection } from '../../lib/scrollToSection';
import './DesktopNavbar.css';

interface DesktopNavbarProps {
  activeLayer: IcebergLayerId;
  onOpenIntake?: () => void;
}

export function DesktopNavbar({ activeLayer, onOpenIntake }: DesktopNavbarProps) {
  const { content, locale } = useI18n();
  const { icebergLayers } = content;
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const updateVisibility = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 50) {
        setHidden(false);
      } else if (delta > 4) {
        setHidden(true);
      } else if (delta < -4) {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  const activeIndex = icebergLayers.findIndex((l) => l.id === activeLayer);
  const displayIndex = activeIndex >= 0 ? activeIndex + 1 : 1;
  const totalLayers = String(icebergLayers.length).padStart(2, '0');

  return (
    <header
      className={`desktop-navbar${hidden ? ' desktop-navbar--hidden' : ''}`}
      aria-label="Navegación principal de escritorio"
    >
      <div className="desktop-navbar__inner">
        {/* Brand identity */}
        <div className="desktop-navbar__brand">
          <a
            href="#problem"
            onClick={(e) => handleScrollTo(e, 'problem')}
            className="desktop-navbar__brand-link"
            aria-label={locale === 'es' ? 'Thinking as a Service - Inicio' : 'Thinking as a Service - Home'}
          >
            <span className="desktop-navbar__logo-text">Thinking as a Service</span>
            <span className="desktop-navbar__badge">
              {locale === 'es' ? 'Consultoría Pre-IA' : 'Pre-AI Strategy'}
            </span>
          </a>
        </div>

        {/* Iceberg depth wayfinder */}
        <nav className="desktop-navbar__nav" aria-label="Capas del iceberg">
          <ul className="desktop-navbar__list">
            {icebergLayers.map((layer, idx) => {
              const isActive = layer.id === activeLayer;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <li key={layer.id} className="desktop-navbar__item">
                  <a
                    href={`#${layer.id}`}
                    onClick={(e) => handleScrollTo(e, layer.id)}
                    className={`desktop-navbar__link ${isActive ? 'desktop-navbar__link--active' : ''}`}
                    aria-current={isActive ? 'step' : undefined}
                    title={layer.label}
                  >
                    <span className="desktop-navbar__num">{num}</span>
                    <span className="desktop-navbar__label">{layer.shortLabel}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="desktop-navbar__actions">
          <span className="desktop-navbar__depth-telemetry" aria-hidden="true">
            DEP_0{displayIndex}/{totalLayers}
          </span>
          {onOpenIntake && (
            <button
              type="button"
              className="desktop-navbar__intake-btn"
              onClick={onOpenIntake}
            >
              Reality Audit
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
