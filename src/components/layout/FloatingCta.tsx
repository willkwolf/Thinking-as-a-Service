import { useEffect, useState } from 'react';
import { useI18n } from '../../hooks/useI18n';
import './FloatingCta.css';

export function FloatingCta() {
  const [visible, setVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const { content } = useI18n();
  const { ui, playbook, footer } = content;
  const href = `${playbook.whatsappBase}?text=${encodeURIComponent(footer.ctaMessage)}`;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const footerEl = document.querySelector('footer.org-board-footer');
    if (!footerEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      id="floating-cta"
      className={`floating-cta${visible && !footerVisible ? ' visible' : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {ui.floatingCta}
    </a>
  );
}

