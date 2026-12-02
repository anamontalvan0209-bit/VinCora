import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/vincoraData';
import { ImageIcon, MapPinIcon, XIcon } from './Icons';

const THEME_PALETTES = {
  purpura: { bg1: '#F3E8FF', bg2: '#FDE2E4', primary: '#7E22CE', secondary: '#FF6F61' },
  turquesa: { bg1: '#CCFBF1', bg2: '#E0F2FE', primary: '#0D9488', secondary: '#0284C7' },
  celeste: { bg1: '#E0F2FE', bg2: '#FAF5FF', primary: '#0284C7', secondary: '#7E22CE' },
  coral: { bg1: '#FFE2DF', bg2: '#FEF3C7', primary: '#E65345', secondary: '#F59E0B' },
  rosa: { bg1: '#FCE7F3', bg2: '#F3E8FF', primary: '#E60067', secondary: '#7E22CE' },
  menta: { bg1: '#DCFCE7', bg2: '#CCFBF1', primary: '#0F766E', secondary: '#14B8A6' },
};

function GalleryScene({ theme, title }) {
  const p = THEME_PALETTES[theme] || THEME_PALETTES.purpura;
  return (
    <svg viewBox="0 0 400 250" className="gallery-svg" role="img" aria-label={title}>
      <defs>
        <linearGradient id={`gal-grad-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#gal-grad-${theme})`} />
      <circle cx="70" cy="60" r="38" fill={p.primary} opacity="0.16" />
      <circle cx="335" cy="190" r="52" fill={p.secondary} opacity="0.18" />
      <path d="M0 195 Q110 155 215 188 T400 175 L400 250 L0 250 Z" fill={p.primary} opacity="0.14" />
      {/* Personajes estilizados representando comunidad */}
      <circle cx="145" cy="112" r="22" fill="#FDBA8C" />
      <path d="M115 182 C115 142 175 142 175 182 Z" fill={p.primary} />
      <circle cx="205" cy="126" r="18" fill="#FDBA8C" />
      <path d="M180 182 C180 150 230 150 230 182 Z" fill={p.secondary} />
      <circle cx="260" cy="112" r="22" fill="#FDBA8C" />
      <path d="M230 182 C230 142 290 142 290 182 Z" fill={p.primary} opacity="0.85" />
      <circle cx="205" cy="68" r="18" fill="#FFFFFF" opacity="0.92" />
      <path
        d="M205 77 C199 72 196 67 199 63 C201.5 60.5 205 63 205 65 C205 63 208.5 60.5 211 63 C214 67 211 72 205 77 Z"
        fill={p.secondary}
      />
    </svg>
  );
}

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section id="galeria" className="section-vc">
      <div className="container-vc">
        <div className="section-header-vc">
          <span className="section-pill-vc">
            <ImageIcon size={15} className="icon-purpura" /> Galería de Actividades • Iquitos
          </span>
          <h2 className="section-title-vc">Espacios de Encuentro y Comunidad en Loreto</h2>
          <p className="section-subtitle-vc">
            Conoce las dinámicas familiares, talleres escolares y jornadas comunitarias que impulsamos con Vínculos de
            Corazón.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="glass-card gallery-card"
              role="button"
              tabIndex={0}
              aria-label={`Ver detalle de ${item.title}`}
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
            >
              <div className="gallery-media">
                <GalleryScene theme={item.theme} title={item.title} />
                <span className="gallery-tag">{item.category}</span>
              </div>
              <div className="gallery-body">
                <h3>{item.title}</h3>
                <p className="gallery-place">
                  <MapPinIcon size={13} className="icon-coral" /> {item.place}
                </p>
                <p className="gallery-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {selectedItem && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedItem(null);
            }}
          >
            <div className="glass-surface modal-card modal-card-md animate-fade-up">
              <div className="modal-header">
                <div>
                  <span className="section-pill-vc">{selectedItem.category}</span>
                  <h3 id="gallery-modal-title" className="modal-title">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Cerrar vista de galería"
                  className="modal-close-btn"
                >
                  <XIcon size={20} />
                </button>
              </div>
              <div className="gallery-modal-media">
                <GalleryScene theme={selectedItem.theme} title={selectedItem.title} />
              </div>
              <p className="gallery-modal-place">
                <MapPinIcon size={15} className="icon-coral" /> {selectedItem.place}
              </p>
              <p className="gallery-modal-desc">{selectedItem.desc}</p>
              <div className="modal-footer">
                <button type="button" onClick={() => setSelectedItem(null)} className="btn-morado-pill action-btn">
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
