import { CSuiteButton } from '../atoms/CSuiteButton';
import { TelemetryBadge } from '../atoms/TelemetryBadge';

export interface BoardIntakeFooterProps {
  onOpenIntake?: () => void;
  className?: string;
}

/**
 * BoardIntakeFooter: High-discretion C-Suite footer.
 * Direct translation of Axiom/Lumena closing atmosphere with confidential advisory access.
 */
export function BoardIntakeFooter({
  onOpenIntake,
  className = '',
}: BoardIntakeFooterProps) {
  return (
    <footer
      data-atomic="org-footer"
      className={`org-footer org-board-footer ${className}`.trim()}
    >
      <div className="org-footer__grid">
        <div className="org-footer__brand">
          <div className="org-footer__brand-line">
            <span className="org-footer__brand-mark" aria-hidden="true" />
            <span className="org-footer__brand-name">Thinking as a Service</span>
          </div>
          <p className="org-footer__about">
            Casa Matriz de investigación aplicada, epistemología de sistemas complejos y
            gobernanza ontológica ISO 30401. Vinculada a <strong>Boutique Digital</strong> para
            la consultoría de software y optimización de operaciones.
          </p>
          <TelemetryBadge label="HUB" value="RESEARCH & EPISTEMOLOGÍA" status="active" />
        </div>

        <div className="org-footer__column">
          <h2 className="org-footer__column-title">Capacidades &amp; Ecosistema</h2>
          <ul className="org-footer__list">
            <li className="org-footer__list-item">
              Consultoría de Software (Boutique Digital)
            </li>
            <li className="org-footer__list-item">
              Consultoría de Operaciones (TOC &amp; Cuellos de Botella)
            </li>
            <li className="org-footer__list-item">
              Knowledge: Thinking-as-a-Service (Casa Matriz)
            </li>
            <li className="org-footer__list-item">
              Habilitación In-Company (Supervisión Agéntica)
            </li>
          </ul>
        </div>

        <div className="org-footer__column">
          <h2 className="org-footer__column-title">
            Contacto Directo con Ingeniería &amp; Operaciones
          </h2>
          <p className="org-footer__contact">
            Conversa directamente con nuestro equipo técnico y de operaciones para evaluar
            viabilidad de arquitectura, cronogramas de entrega y modelos de asignación sin
            rodeos.
          </p>
          <div className="org-footer__actions">
            <CSuiteButton
              variant="primary"
              href="https://wa.me/573002976815?text=Hola,%20quisiera%20conversar%20con%20el%20equipo%20de%20Boutique%20Digital%20sobre%20un%20proyecto"
            >
              Contactar por WhatsApp (+57 300 297 6815)
            </CSuiteButton>
            {onOpenIntake && (
              <CSuiteButton variant="outline" onClick={onOpenIntake}>
                Solicitar Radiografía
              </CSuiteButton>
            )}
          </div>
        </div>
      </div>

      <div className="org-footer__bottom">
        <p className="org-footer__legal">
          © 2026 Boutique Digital · Casa Matriz Thinking-as-a-Service · Doctrina Zero-Tracking ·
          Privacidad por diseño (Ley 1581 / GDPR)
        </p>
        <ul className="org-footer__standards">
          <li>ISO 30401:2018 Governance</li>
          <li>Teoría de Restricciones (TOC)</li>
          <li>Human-in-the-Loop (HitL)</li>
        </ul>
      </div>
    </footer>
  );
}
