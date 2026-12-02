import { CompassIcon, HeartHandshakeIcon, SproutIcon, UsersIcon } from './Icons';

export default function AboutSection() {
  return (
    <section id="sobre-nosotros" className="section-vc">
      <div className="container-vc">
        <div className="section-header-vc">
          <span className="section-pill-vc">
            <SproutIcon size={15} className="icon-turquesa" /> Sobre Nosotros • VinCora Loreto
          </span>
          <h2 className="section-title-vc">
            Acompañamos el Crecimiento Integral de Familias y Comunidades
          </h2>
          <p className="section-subtitle-vc">
            Nacemos en Iquitos, Loreto para acercar herramientas prácticas de crianza positiva, diálogo asertivo y
            redes gratuitas de apoyo emocional a hogares, parejas y escuelas amazónicas.
          </p>
        </div>

        {/* Bloque principal Sobre Nosotros: Descripción + Misión/Visión + Imagen representativa */}
        <div className="glass-surface about-main-grid">
          <div className="about-text-col">
            <span className="about-kicker">Proyecto Educativo y Comunitario</span>
            <h3 className="about-heading">¿Qué es Vínculos de Corazón (VinCora)?</h3>
            <p className="about-paragraph">
              <strong>VinCora</strong> es una iniciativa de bienestar familiar, escolar y comunitario creada en la
              región Loreto. Creemos que los hogares emocionalmente seguros, basados en el respeto mutuo y la
              corresponsabilidad, son la raíz del desarrollo saludable en niñas, niños, adolescentes y personas adultas.
            </p>

            <div className="mission-vision-grid">
              <article className="glass-card mv-card mv-card-turquesa">
                <div className="mv-header">
                  <span className="mv-icon mv-icon-turquesa">
                    <HeartHandshakeIcon size={18} />
                  </span>
                  <h4>Nuestra Misión</h4>
                </div>
                <p>
                  Brindar recursos interactivos, guías prácticas y acceso directo a los servicios locales de salud mental
                  y protección en Iquitos para fortalecer la comunicación afectiva y la convivencia pacífica.
                </p>
              </article>

              <article className="glass-card mv-card mv-card-purpura">
                <div className="mv-header">
                  <span className="mv-icon mv-icon-purpura">
                    <CompassIcon size={18} />
                  </span>
                  <h4>Nuestra Visión</h4>
                </div>
                <p>
                  Consolidar una comunidad loretana donde cada familia, pareja y escuela cuente con espacios de escucha,
                  equilibrio cotidiano y redes de apoyo cercanas para crecer con alegría y dignidad.
                </p>
              </article>
            </div>
          </div>

          {/* Ilustración representativa amazónica / comunitaria */}
          <div className="clay-stage about-visual-card">
            <svg
              viewBox="0 0 460 340"
              className="about-svg"
              role="img"
              aria-label="Ilustración representativa de VinCora en la Amazonía de Iquitos: hogar, río y comunidad unida"
            >
              <defs>
                <linearGradient id="amazonSky" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FAF5FF" />
                  <stop offset="50%" stopColor="#E0F2FE" />
                  <stop offset="100%" stopColor="#CCFBF1" />
                </linearGradient>
                <linearGradient id="amazonRiver" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#14B8A6" />
                </linearGradient>
              </defs>
              <rect width="460" height="340" rx="22" fill="url(#amazonSky)" />
              <circle cx="375" cy="72" r="34" fill="#FFA097" opacity="0.85" />
              <path d="M0 240 Q120 200 230 230 T460 218 L460 340 L0 340 Z" fill="url(#amazonRiver)" opacity="0.25" />
              <path d="M0 265 Q130 238 250 265 T460 252 L460 340 L0 340 Z" fill="url(#amazonRiver)" opacity="0.4" />

              {/* Hojas amazónicas */}
              <path d="M40 230 C35 160 95 140 112 200 C80 210 60 222 40 230 Z" fill="#14B8A6" opacity="0.7" />
              <path d="M350 220 C365 150 420 145 428 210 C395 215 375 218 350 220 Z" fill="#0D9488" opacity="0.65" />

              {/* Casa comunitaria */}
              <g>
                <polygon points="230,85 135,155 325,155" fill="#7E22CE" />
                <rect x="155" y="155" width="150" height="95" rx="14" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="4" />
                <rect x="208" y="185" width="44" height="65" rx="10" fill="#FDE2E4" stroke="#FF6F61" strokeWidth="2.5" />
                <circle cx="182" cy="186" r="14" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="2.5" />
                <circle cx="278" cy="186" r="14" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="2.5" />
              </g>

              {/* Corazón comunitario */}
              <circle cx="230" cy="128" r="18" fill="#FFFFFF" />
              <path
                d="M230 137 C224 132 221 127 224 123 C226.5 120.5 230 123 230 125 C230 123 233.5 120.5 236 123 C239 127 236 132 230 137 Z"
                fill="#FF007F"
              />
              <text x="230" y="305" textAnchor="middle" fill="#3B0764" fontSize="14" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                Iquitos • Loreto • Vínculos de Corazón
              </text>
            </svg>
          </div>
        </div>

        {/* 3 Pilares del Desarrollo Saludable */}
        <div id="desarrollo-integral" className="pillars-grid">
          <article className="glass-card glass-card-hover pillar-card pillar-turquesa">
            <div>
              <div className="pillar-icon pillar-icon-turquesa">
                <SproutIcon size={22} />
              </div>
              <h3>Niñez: Juego, Apego y Curiosidad</h3>
              <p>
                El juego libre al aire libre, el descanso adecuado, la lectura compartida y rutinas predecibles brindan
                seguridad emocional y estimulan el desarrollo cerebral saludable.
              </p>
            </div>
            <div className="pillar-footer pillar-footer-turquesa">
              Reto semanal: Dedicar 30 minutos a jugar o leer juntos sin pantallas.
            </div>
          </article>

          <article className="glass-card glass-card-hover pillar-card pillar-celeste">
            <div>
              <div className="pillar-icon pillar-icon-celeste">
                <CompassIcon size={22} />
              </div>
              <h3>Adolescencia: Autonomía y Proyecto de Vida</h3>
              <p>
                Las y los jóvenes necesitan espacios para opinar, tomar decisiones progresivas, practicar deporte o arte
                y sentirse respaldados en sus metas educativas y vocacionales.
              </p>
            </div>
            <div className="pillar-footer pillar-footer-celeste">
              Reto semanal: Conversar sobre sus sueños y metas sin juzgar.
            </div>
          </article>

          <article className="glass-card glass-card-hover pillar-card pillar-purpura">
            <div>
              <div className="pillar-icon pillar-icon-purpura">
                <UsersIcon size={22} />
              </div>
              <h3>Parejas, Adultos y Comunidad: Autocuidado</h3>
              <p>
                Cultivar el respeto mutuo en pareja y mantener lazos con vecinos, escuelas y redes comunitarias en
                Iquitos reduce el estrés y enriquece la vida compartida.
              </p>
            </div>
            <div className="pillar-footer pillar-footer-purpura">
              Reto semanal: Compartir una actividad recreativa o caminata en armonía.
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
