import { TESTIMONIALS_DATA } from '../data/vincoraData';
import { HeartIcon, StarIcon } from './Icons';

export default function TestimonialsSection() {
  return (
    <section id="testimonios" className="section-vc">
      <div className="container-vc">
        <div className="section-header-vc">
          <span className="section-pill-vc">
            <HeartIcon size={14} filled className="icon-coral" /> Testimonios de Nuestra Comunidad
          </span>
          <h2 className="section-title-vc">Voces de Familias, Parejas y Docentes en Iquitos</h2>
          <p className="section-subtitle-vc">
            Experiencias cotidianas de quienes aplican las herramientas de VinCora en sus hogares y escuelas.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((item) => (
            <article key={item.id} className="glass-card glass-card-hover testimonial-card">
              <div className="testimonial-stars" aria-label="Valoración de 5 estrellas">
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} size={15} className="icon-coral" />
                ))}
              </div>
              <blockquote className="testimonial-quote">“{item.quote}”</blockquote>
              <div className="testimonial-author">
                <div className={`avatar-circle avatar-${item.accent}`} aria-hidden="true">
                  {item.initials}
                </div>
                <div>
                  <p className="author-name">{item.name}</p>
                  <p className="author-role">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
