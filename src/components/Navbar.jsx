import { useState } from 'react';
import vincoraLogo from '../assets/vincora-brand-logo.png';
import {
  MapPinIcon,
  HeartHandshakeIcon,
  MenuIcon,
  XIcon,
  HomeIcon,
  GaugeIcon,
  ScaleIcon,
  PhoneIcon,
  SparklesIcon,
} from './Icons';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-nosotros', label: 'Nosotros' },
  { href: '#habitos-familiares', label: 'Hábitos y Crianza' },
  { href: '#termometro-armonia', label: 'Termómetro' },
  { href: '#corresponsabilidad', label: 'Equilibrio en Casa' },
  { href: '#mitos-crianza', label: 'Mitos y Realidades' },
  { href: '#contacto', label: 'Inscripciones', highlight: true },
  { href: '#directorio-bienestar', label: 'Red de Apoyo' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Franja superior institucional */}
      <div className="top-banner" role="region" aria-label="Información institucional">
        <div className="container-vc top-banner-inner">
          <div className="top-banner-item">
            <MapPinIcon size={14} className="icon-coral" />
            <strong>Iquitos - Loreto, Perú</strong>
            <span className="hide-sm">|</span>
            <span>Plataforma Educativa de Vínculos de Corazón y Desarrollo Saludable</span>
          </div>
          <div className="top-banner-item">
            <span className="hide-md">
              Orientación Familiar: <strong>Línea 113 (Op. 5)</strong>
            </span>
            <a href="#contacto" className="top-banner-cta">
              <HeartHandshakeIcon size={13} /> Inscripciones a VinCora
            </a>
          </div>
        </div>
      </div>

      {/* Navbar de cristal flotante */}
      <header className="navbar-wrapper">
        <div className="container-vc">
          <div className="glass-navbar navbar-inner">
            <a href="#inicio" className="brand-link" aria-label="VinCora Inicio">
              <div className="brand-badge">
                <img src={vincoraLogo} alt="Logo VinCora" className="brand-logo-img" />
              </div>
              <div>
                <span className="brand-name">
                  Vin<span className="brand-accent">Cora</span>
                </span>
                <span className="brand-sub">Vínculos de Corazón • Iquitos</span>
              </div>
            </a>

            <nav className="desktop-nav" aria-label="Navegación principal">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={item.highlight ? 'nav-link-pill nav-link-highlight' : 'nav-link-pill'}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="desktop-cta">
              <a href="#caja-herramientas" className="btn-morado-pill nav-action-btn">
                <SparklesIcon size={16} />
                Guías y Trivia
              </a>
            </div>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>

          {mobileOpen && (
            <nav className="glass-surface mobile-drawer animate-fade-up" aria-label="Menú móvil">
              <div className="mobile-drawer-grid">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="mobile-drawer-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#caja-herramientas"
                  className="btn-morado-pill mobile-drawer-cta"
                  onClick={() => setMobileOpen(false)}
                >
                  Guías Descargables y Trivia
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Barra lateral flotante rápida */}
      <aside aria-label="Navegación rápida flotante" className="floating-dock-wrap">
        <nav className="floating-dock">
          <a href="#inicio" title="Inicio" aria-label="Ir a Inicio" className="dock-btn">
            <HomeIcon size={16} />
          </a>
          <a href="#sobre-nosotros" title="Sobre Nosotros" aria-label="Ir a Sobre Nosotros" className="dock-btn">
            <HeartHandshakeIcon size={16} />
          </a>
          <a href="#termometro-armonia" title="Termómetro de Armonía" aria-label="Ir a Termómetro" className="dock-btn dock-turquesa">
            <GaugeIcon size={16} />
          </a>
          <a href="#corresponsabilidad" title="Simulador de Equilibrio" aria-label="Ir a Simulador" className="dock-btn dock-celeste">
            <ScaleIcon size={16} />
          </a>
          <a href="#directorio-bienestar" title="Red de Apoyo Iquitos" aria-label="Ir a Red de Apoyo" className="dock-btn dock-coral">
            <PhoneIcon size={16} />
          </a>
        </nav>
      </aside>
    </>
  );
}
