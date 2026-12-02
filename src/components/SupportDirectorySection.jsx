import { useState } from 'react';
import { SERVICES_CARDS } from '../data/vincoraData';
import {
  BabyIcon,
  BrainIcon,
  CheckIcon,
  CopyIcon,
  HeartIcon,
  InfoIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
  SparklesIcon,
} from './Icons';

const FILTERS = [
  { id: 'all', label: 'Todos los servicios (6)' },
  { id: 'salud', label: 'Salud Mental y Emocional' },
  { id: 'ninez', label: 'Niñez y Adolescencia' },
  { id: 'familia', label: 'Consejería Familiar' },
  { id: 'digital', label: 'Orientación Telefónica / Web' },
];

function ServiceIcon({ serviceKey }) {
  switch (serviceKey) {
    case 'linea113':
      return <HeartIcon size={20} className="icon-turquesa" />;
    case 'demuna':
      return <BabyIcon size={20} className="icon-coral" />;
    case 'csmc':
      return <BrainIcon size={20} className="icon-celeste" />;
    case 'adolescentes':
      return <SparklesIcon size={20} className="icon-turquesa" />;
    case 'linea100':
      return <PhoneIcon size={20} className="icon-purpura" />;
    default:
      return <MessageCircleIcon size={20} className="icon-celeste" />;
  }
}

export default function SupportDirectorySection({ onOpenModal, onCopyNumber, copiedKey }) {
  const [category, setCategory] = useState('all');

  const visibleCards = SERVICES_CARDS.filter(
    (card) => category === 'all' || card.categories.includes(category)
  );

  return (
    <section id="directorio-bienestar" className="section-vc">
      <div className="container-vc">
        <div className="section-header-vc">
          <span className="section-pill-vc">
            <MapPinIcon size={15} className="icon-coral" /> Servicios Locales • Iquitos - Loreto, Perú
          </span>
          <h2 className="section-title-vc">Centros de Orientación y Servicios de Apoyo Comunitario</h2>
          <p className="section-subtitle-vc">
            Servicios gratuitos de acompañamiento psicológico, crianza, salud adolescente y fortalecimiento de vínculos
            disponibles en <strong>Iquitos, Maynas y toda la región Loreto</strong>.
          </p>
        </div>

        {/* Filtros de categoría */}
        <div className="filter-pills-row" role="group" aria-label="Filtrar servicios de apoyo">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setCategory(f.id)}
              className={category === f.id ? 'btn-morado-pill filter-pill' : 'filter-pill filter-pill-idle'}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid de 6 tarjetas de servicios */}
        <div className="services-grid">
          {visibleCards.map((card) => {
            const isCopied = copiedKey === `${card.key}-card`;
            return (
              <article key={card.key} className="glass-card glass-card-hover service-card">
                <div>
                  <div className="service-card-top">
                    <span className={`service-badge badge-soft-${card.accent}`}>{card.badge}</span>
                    <ServiceIcon serviceKey={card.key} />
                  </div>
                  <h3 className="service-title">{card.title}</h3>
                  <p className={`service-org org-${card.accent}`}>{card.org}</p>
                  <p className="service-summary">{card.summary}</p>
                </div>

                {card.type === 'phone' ? (
                  <div className="service-footer-stack">
                    <div className={`service-box service-box-${card.accent}`}>
                      <div>
                        <span className="service-box-kicker">{card.footerTop}</span>
                        <span className="service-box-number">{card.footerMain}</span>
                      </div>
                      <div className="service-btn-pair">
                        <button
                          type="button"
                          onClick={() => onCopyNumber(card.phone, card.phoneLabel, `${card.key}-card`)}
                          className={`btn-copy-pill btn-copy-${card.accent}`}
                        >
                          {isCopied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                          <span>{isCopied ? 'Copiado' : 'Copiar'}</span>
                        </button>
                        <a
                          href={`tel:${card.phone}`}
                          onClick={() => onOpenModal(card.key)}
                          className={`btn-call-pill btn-call-${card.accent}`}
                        >
                          <PhoneIcon size={14} />
                          <span>Llamar</span>
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenModal(card.key)}
                      className={`btn-details-wide btn-details-${card.accent}`}
                    >
                      <InfoIcon size={14} />
                      <span>{card.ctaLabel}</span>
                    </button>
                  </div>
                ) : (
                  <div className={`service-box service-box-${card.accent}`}>
                    <div>
                      <span className="service-box-kicker">{card.footerTop}</span>
                      <span className="service-box-label">{card.footerMain}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenModal(card.key)}
                      className={`btn-call-pill btn-call-${card.accent}`}
                    >
                      {card.ctaLabel}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
