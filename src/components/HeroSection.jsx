import {
  ArrowRightIcon,
  GaugeIcon,
  HeartHandshakeIcon,
  HeartIcon,
  MapPinIcon,
  ScaleIcon,
  SparklesIcon,
  SproutIcon,
} from './Icons';

export default function HeroSection() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container-vc">
        <div className="glass-hero-shell hero-shell">
          <div className="hero-grid">
            {/* Columna izquierda */}
            <div className="hero-copy">
              <div className="hero-badge">
                <span className="pulse-dot" aria-hidden="true" />
                <span>VinCora • Vínculos de Corazón y Hogares Saludables en Iquitos</span>
              </div>

              <h1 className="hero-title">
                Cultivemos <span className="hero-gradient-text">Vínculos de Corazón</span> y Desarrollo Saludable
              </h1>

              <p className="hero-description">
                Desde la Amazonía peruana, <strong>VinCora</strong> acompaña a familias, parejas, jóvenes, niñas, niños
                y docentes con herramientas interactivas para fortalecer la crianza con afecto, el diálogo empático, el
                equilibrio del hogar y la salud emocional en cada etapa de la vida.
              </p>

              <div className="hero-pills">
                <div className="hero-meta-pill">
                  <span className="meta-pill-icon meta-pill-turquesa">
                    <HeartIcon size={14} filled className="icon-coral" />
                  </span>
                  <span>Vínculos de Corazón • VinCora</span>
                </div>
                <div className="hero-meta-pill">
                  <span className="meta-pill-icon meta-pill-celeste">
                    <MapPinIcon size={14} className="icon-celeste" />
                  </span>
                  <span>Comunidad Iquitos - Loreto</span>
                </div>
              </div>
            </div>

            {/* Columna derecha: Ilustración Claymorphism + Accesos Rápidos 2x2 */}
            <div className="hero-visual-col">
              <div className="clay-stage hero-illustration-card">
                <div className="hero-float-badge">
                  <span className="float-badge-icon">
                    <SparklesIcon size={14} className="icon-turquesa" />
                  </span>
                  <span>Bienestar &amp; Afecto 3D</span>
                </div>

                <svg
                  viewBox="0 0 580 350"
                  className="hero-svg"
                  role="img"
                  aria-label="Ilustración estilo 3D suave de familia unida con valores de vínculos de corazón, diálogo y desarrollo saludable en VinCora"
                >
                  <defs>
                    <filter id="clayShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#581C87" floodOpacity="0.14" />
                    </filter>
                    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#F472B6" floodOpacity="0.35" />
                    </filter>
                    <radialGradient id="clayBg" cx="35%" cy="25%" r="85%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#FDF4FF" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#E6FFFA" stopOpacity="0.9" />
                    </radialGradient>
                    <radialGradient id="claySkin" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFE0C2" />
                      <stop offset="65%" stopColor="#FDBA8C" />
                      <stop offset="100%" stopColor="#F59E72" />
                    </radialGradient>
                    <radialGradient id="clayLavender" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#E9D5FF" />
                      <stop offset="60%" stopColor="#C084FC" />
                      <stop offset="100%" stopColor="#9333EA" />
                    </radialGradient>
                    <radialGradient id="clayMint" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#CCFBF1" />
                      <stop offset="60%" stopColor="#5EEAD4" />
                      <stop offset="100%" stopColor="#14B8A6" />
                    </radialGradient>
                    <radialGradient id="clayPeach" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#FFE4E6" />
                      <stop offset="60%" stopColor="#FDA4AF" />
                      <stop offset="100%" stopColor="#FF6F61" />
                    </radialGradient>
                    <radialGradient id="claySky" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#E0F2FE" />
                      <stop offset="60%" stopColor="#7DD3FC" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </radialGradient>
                    <radialGradient id="clayHeart" cx="35%" cy="25%" r="75%">
                      <stop offset="0%" stopColor="#FFD1DC" />
                      <stop offset="45%" stopColor="#FF6B9D" />
                      <stop offset="100%" stopColor="#C026D3" />
                    </radialGradient>
                    <linearGradient id="clayTable" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#E9D5FF" />
                    </linearGradient>
                  </defs>

                  <rect width="580" height="350" rx="24" fill="url(#clayBg)" />
                  <circle cx="88" cy="78" r="46" fill="url(#clayPeach)" opacity="0.28" />
                  <circle cx="496" cy="84" r="38" fill="url(#clayMint)" opacity="0.35" />
                  <circle cx="484" cy="286" r="54" fill="url(#clayLavender)" opacity="0.22" />
                  <circle cx="110" cy="278" r="32" fill="url(#claySky)" opacity="0.25" />

                  <g filter="url(#clayShadow)">
                    <rect x="206" y="28" width="168" height="106" rx="24" fill="#F0FDFA" stroke="#FFFFFF" strokeWidth="5" />
                    <path d="M210 112 Q252 92 290 110 T370 108 L370 130 L210 130 Z" fill="url(#clayMint)" opacity="0.55" />
                    <circle cx="334" cy="60" r="15" fill="url(#clayPeach)" />
                    <ellipse cx="255" cy="58" rx="22" ry="10" fill="#FFFFFF" opacity="0.85" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <rect x="115" y="248" width="350" height="26" rx="13" fill="url(#clayTable)" stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="155" y="274" width="18" height="58" rx="9" fill="#C084FC" />
                    <rect x="407" y="274" width="18" height="58" rx="9" fill="#C084FC" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <path d="M126 248 C126 190, 212 190, 212 248 Z" fill="url(#claySky)" />
                    <rect x="148" y="206" width="42" height="42" rx="14" fill="url(#clayPeach)" opacity="0.9" />
                    <circle cx="169" cy="150" r="30" fill="url(#claySkin)" />
                    <path d="M139 146 C139 112, 199 112, 199 146 C188 136, 150 136, 139 146 Z" fill="#6B21A8" />
                    <ellipse cx="158" cy="140" rx="7" ry="4" fill="#FFFFFF" opacity="0.45" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <path d="M254 248 C254 202, 326 202, 326 248 Z" fill="url(#clayMint)" />
                    <rect x="268" y="220" width="44" height="28" rx="10" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2.5" />
                    <circle cx="290" cy="172" r="25" fill="url(#claySkin)" />
                    <circle cx="269" cy="158" r="11" fill="#7E22CE" />
                    <circle cx="311" cy="158" r="11" fill="#7E22CE" />
                    <ellipse cx="282" cy="162" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.45" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <path d="M368 248 C368 190, 454 190, 454 248 Z" fill="url(#clayPeach)" />
                    <circle cx="411" cy="148" r="30" fill="url(#claySkin)" />
                    <path d="M380 148 C380 108, 442 108, 442 152 C442 164, 430 166, 428 152 Z" fill="#3B0764" />
                    <ellipse cx="400" cy="138" rx="7" ry="4" fill="#FFFFFF" opacity="0.45" />
                    <rect x="344" y="222" width="34" height="24" rx="8" fill="#E0F2FE" />
                  </g>

                  <g filter="url(#softGlow)">
                    <circle cx="290" cy="116" r="24" fill="#FFFFFF" fillOpacity="0.92" />
                    <path
                      d="M290 128 C282 121, 278 114, 282 109 C285.5 105.5, 290 109, 290 111.5 C290 109, 294.5 105.5, 298 109 C302 114, 298 121, 290 128 Z"
                      fill="url(#clayHeart)"
                    />
                    <ellipse cx="285" cy="111" rx="2.5" ry="1.5" fill="#FFFFFF" opacity="0.7" />
                  </g>

                  <circle cx="215" cy="122" r="7" fill="url(#clayLavender)" opacity="0.8" />
                  <circle cx="366" cy="120" r="8" fill="url(#clayMint)" opacity="0.85" />
                </svg>
              </div>

              {/* Botón principal ancho con degradado morado */}
              <a href="#contacto" className="btn-morado-pill hero-wide-cta">
                <span>Inscripciones a VinCora</span>
                <ArrowRightIcon size={19} />
              </a>

              <div className="hero-tiles-grid">
                <a href="#corresponsabilidad" className="glass-card glass-card-hover hero-tile">
                  <div className="tile-icon tile-celeste">
                    <ScaleIcon size={20} />
                  </div>
                  <div>
                    <p className="tile-title">Simulador</p>
                    <p className="tile-sub">Equilibrio del hogar</p>
                  </div>
                </a>

                <a href="#sobre-nosotros" className="glass-card glass-card-hover hero-tile">
                  <div className="tile-icon tile-turquesa">
                    <SproutIcon size={20} />
                  </div>
                  <div>
                    <p className="tile-title">Misión y Etapas</p>
                    <p className="tile-sub">Niñez y juventud</p>
                  </div>
                </a>

                <a href="#directorio-bienestar" className="glass-card glass-card-hover hero-tile">
                  <div className="tile-icon tile-coral">
                    <HeartHandshakeIcon size={20} />
                  </div>
                  <div>
                    <p className="tile-title">Red de Apoyo</p>
                    <p className="tile-sub">Servicios en Iquitos</p>
                  </div>
                </a>

                <a href="#termometro-armonia" className="glass-card glass-card-hover hero-tile">
                  <div className="tile-icon tile-purpura">
                    <GaugeIcon size={20} />
                  </div>
                  <div>
                    <p className="tile-title">Termómetro de Armonía</p>
                    <p className="tile-sub">Clima emocional en casa</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
