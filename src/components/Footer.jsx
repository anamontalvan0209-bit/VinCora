import vincoraLogo from '../assets/vincora-logo.jpg';
import { MapPinIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="vc-footer">
      <div className="container-vc">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand-row">
              <div className="footer-logo-box">
                <img src={vincoraLogo} alt="Logo VinCora Vínculos de Corazón" className="footer-logo-img" />
              </div>
              <div>
                <span className="footer-brand-name">
                  Vin<span>Cora</span>
                </span>
                <span className="footer-brand-sub">Vínculos de Corazón • Iquitos, Loreto</span>
              </div>
            </div>
            <p className="footer-desc">
              Plataforma educativa comunitaria orientada a fortalecer la crianza positiva, el diálogo asertivo, el
              equilibrio en el hogar y el bienestar emocional en la Amazonía peruana.
            </p>
            <div className="footer-socials" aria-label="Redes sociales de VinCora">
              <a
                href="https://www.gob.pe/minsa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portal MINSA Gob.pe"
                className="social-pill"
              >
                MINSA
              </a>
              <a
                href="https://www.gob.pe/munimaynas"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Municipalidad de Maynas"
                className="social-pill"
              >
                Maynas
              </a>
              <a
                href="https://chat100.warminan.gob.pe"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat 100 Consejería Digital"
                className="social-pill"
              >
                Chat 100
              </a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Enlaces rápidos</h4>
            <ul>
              <li>
                <a href="#inicio">Inicio</a>
              </li>
              <li>
                <a href="#sobre-nosotros">Sobre Nosotros</a>
              </li>
              <li>
                <a href="#habitos-familiares">Hábitos y Diálogo</a>
              </li>
              <li>
                <a href="#termometro-armonia">Termómetro de Armonía</a>
              </li>
              <li>
                <a href="#corresponsabilidad">Simulador de Equilibrio</a>
              </li>
              <li>
                <a href="#galeria">Galería Comunitaria</a>
              </li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Apoyo Gratuito Iquitos</h4>
            <ul>
              <li>
                <a href="tel:113">Línea 113 (Opción 5) – 24/7</a>
              </li>
              <li>
                <a href="tel:100">Línea 100 – Orientación Familiar</a>
              </li>
              <li>
                <a href="tel:065241170">DEMUNA Maynas – (065) 241-170</a>
              </li>
              <li>
                <a href="#directorio-bienestar">Ver los 6 servicios locales</a>
              </li>
              <li>
                <a href="#contacto">Inscripciones a VinCora</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-location">
            <MapPinIcon size={14} className="icon-coral" /> Iquitos, Maynas • Región Loreto, Perú
          </p>
          <p className="footer-copy">© 2026 VinCora – Vínculos de Corazón. Proyecto educativo y comunitario.</p>
        </div>
      </div>
    </footer>
  );
}
