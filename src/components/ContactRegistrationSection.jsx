import { useState } from 'react';
import {
  CheckCircleIcon,
  CheckIcon,
  HeartHandshakeIcon,
  HeartIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from './Icons';

const STORAGE_KEY = 'vincora_inscripciones_seguras_v1';
const ALLOWED_TYPES = [
  'Familia',
  'Pareja',
  'Madre / Padre / Cuidador',
  'Joven / Adolescente',
  'Docente / Tutor',
];

function sanitizeText(str) {
  return String(str || '')
    .replace(/[<>"'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function computeSignature(payloadStr) {
  let hash = 2166136261;
  const input = `${payloadStr}|VinCora#Iquitos#Loreto#2026`;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function loadSavedRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.bundle !== 'string' || typeof parsed.sig !== 'string') return [];
    if (computeSignature(parsed.bundle) !== parsed.sig) return [];
    const binary = atob(parsed.bundle);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const list = JSON.parse(new TextDecoder().decode(bytes));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveRegistrationsSafely(list) {
  const jsonStr = JSON.stringify(list);
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const bundle = btoa(binary);
  const sig = computeSignature(bundle);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ bundle, sig }));
}

export default function ContactRegistrationSection({ onShowToast }) {
  const [nombres, setNombres] = useState('');
  const [email, setEmail] = useState('');
  const [ciudad, setCiudad] = useState('Iquitos');
  const [tipo, setTipo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [privacidad, setPrivacidad] = useState(false);
  const [errors, setErrors] = useState({});
  const [savedCount, setSavedCount] = useState(() => loadSavedRegistrations().length);
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanNombres = sanitizeText(nombres);
    const cleanEmail = sanitizeText(email).toLowerCase();
    const cleanCiudad = sanitizeText(ciudad);
    const cleanMensaje = sanitizeText(mensaje);
    const cleanTipo = ALLOWED_TYPES.includes(tipo) ? tipo : '';

    const nextErrors = {};
    if (cleanNombres.length < 2) {
      nextErrors.nombres = 'Por favor ingresa tus nombres o el nombre de tu familia/pareja.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (cleanCiudad.length < 2) {
      nextErrors.ciudad = 'Indica tu ciudad o distrito.';
    }
    if (!cleanTipo) {
      nextErrors.tipo = 'Selecciona el tipo de participante.';
    }
    if (!privacidad) {
      nextErrors.privacidad = 'Debes aceptar la participación voluntaria y el aviso de privacidad.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      onShowToast('Revisa los campos obligatorios para completar tu inscripción o mensaje.');
      return;
    }

    const refCode = `VC-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now()
      .toString()
      .slice(-4)}`;
    const record = {
      codigo: refCode,
      nombres: cleanNombres,
      email: cleanEmail,
      ciudad: cleanCiudad,
      tipoParticipante: cleanTipo,
      mensaje: cleanMensaje,
      consentimiento: true,
      fechaRegistro: new Date().toISOString(),
    };

    const existing = loadSavedRegistrations();
    existing.push(record);
    saveRegistrationsSafely(existing);
    setSavedCount(existing.length);

    setConfirmation({
      code: refCode,
      summary: `Gracias, ${cleanNombres}. Tu inscripción voluntaria como «${cleanTipo}» desde ${cleanCiudad} (${cleanEmail}) ha sido registrada de forma segura en VinCora • Vínculos de Corazón.`,
    });
    onShowToast('¡Inscripción y mensaje confirmados y guardados de forma segura!');
  };

  const resetForm = () => {
    setNombres('');
    setEmail('');
    setCiudad('Iquitos');
    setTipo('');
    setMensaje('');
    setPrivacidad(false);
    setErrors({});
    setConfirmation(null);
  };

  return (
    <section id="contacto" className="section-vc">
      <div id="inscripciones-vincora" className="container-vc">
        <div className="section-header-vc">
          <span className="section-pill-vc">
            <HeartHandshakeIcon size={15} className="icon-rosa" /> Contacto e Inscripciones Voluntarias
          </span>
          <h2 className="section-title-vc">Inscripciones a VinCora y Contacto en Iquitos</h2>
          <p className="section-subtitle-vc">
            Invitamos a <strong>familias, parejas y docentes</strong> a inscribirse en nuestros talleres o escribirnos
            para coordinar actividades comunitarias de <strong>Vínculos de Corazón</strong>.
          </p>
        </div>

        <div className="contact-layout">
          {/* Columna izquierda: Beneficios + Privacidad + Contacto e Iquitos Map */}
          <div className="contact-info-col">
            <div className="glass-surface contact-card">
              <div className="contact-card-head">
                <div className="contact-icon-box">
                  <HeartHandshakeIcon size={22} className="icon-rosa" />
                </div>
                <div>
                  <h3>¿Qué vivirás al inscribirte?</h3>
                  <p>Espacios acogedores y participativos</p>
                </div>
              </div>

              <ul className="contact-details-list">
                <li>
                  <span className="benefit-check benefit-turquesa">
                    <CheckIcon size={14} />
                  </span>
                  <span>
                    <strong>Encuentros para familias y parejas:</strong> Dinámicas prácticas para fortalecer la
                    escucha, el afecto y los acuerdos cotidianos.
                  </span>
                </li>
                <li>
                  <span className="benefit-check benefit-celeste">
                    <CheckIcon size={14} />
                  </span>
                  <span>
                    <strong>Actividades adaptadas a cada etapa:</strong> Rutinas saludables, prevención del desgaste y
                    acompañamiento cercano.
                  </span>
                </li>
                <li>
                  <span className="benefit-check benefit-purpura">
                    <CheckIcon size={14} />
                  </span>
                  <span>
                    <strong>Registro 100% voluntario:</strong> Tú decides en qué actividades participar y a tu propio
                    ritmo.
                  </span>
                </li>
              </ul>

              <div className="storage-meta-row">
                <span className="storage-label">
                  <ShieldCheckIcon size={16} className="icon-turquesa" /> Almacenamiento protegido local
                </span>
                <span className="storage-badge">
                  {savedCount === 1 ? '1 inscripción guardada' : `${savedCount} inscripciones guardadas`}
                </span>
              </div>
            </div>

            <div className="privacy-dark-card">
              <div className="privacy-dark-head">
                <ShieldCheckIcon size={19} className="icon-turquesa" />
                <h4>Aviso de Privacidad VinCora</h4>
              </div>
              <p>
                Tus datos se recopilan de manera <strong>voluntaria</strong> únicamente para organizar actividades
                educativas y comunitarias de <strong>VinCora • Vínculos de Corazón</strong>.
              </p>
              <p className="privacy-dark-note">
                No se comparten con terceros ni se utilizan con fines comerciales. Se almacenan localmente en tu
                dispositivo con validación de integridad.
              </p>
            </div>

            {/* Contacto directo y Mapa integrado de Iquitos, Loreto */}
            <div className="glass-surface map-card">
              <div className="map-card-header">
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPinIcon size={14} className="icon-coral" /> Iquitos, Maynas • Loreto, Perú
                </strong>
                <span>
                  <PhoneIcon size={13} className="icon-turquesa" />{' '}
                  <a href="tel:113" className="contact-link">
                    Línea 113
                  </a>{' '}
                  •{' '}
                  <MailIcon size={13} className="icon-celeste" />{' '}
                  <a href="mailto:contacto@vincora-iquitos.pe" className="contact-link">
                    contacto@vincora-iquitos.pe
                  </a>
                </span>
              </div>
              <div className="map-frame-wrap">
                <iframe
                  title="Mapa de Iquitos, Loreto, Perú - Vínculos de Corazón"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-73.268%2C-3.765%2C-73.232%2C-3.732&layer=mapnik&marker=-3.74912%2C-73.25383"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="map-iframe"
                />
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario de Contacto e Inscripción */}
          <div className="glass-surface contact-form-panel">
            <form onSubmit={handleSubmit} noValidate className="vc-form">
              <div className="form-header">
                <h3>Envíanos tu Mensaje o Inscríbete</h3>
                <p>
                  Los campos con <span className="req-star">*</span> son obligatorios para confirmar tu registro.
                </p>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="reg-nombres">
                    Nombres <span className="req-star">*</span>
                  </label>
                  <input
                    id="reg-nombres"
                    type="text"
                    value={nombres}
                    onChange={(e) => setNombres(e.target.value)}
                    placeholder="Ej. Camila y Diego / Familia Ríos"
                    maxLength={100}
                    className={errors.nombres ? 'vc-input vc-input-error' : 'vc-input'}
                  />
                  {errors.nombres && <p className="field-error">{errors.nombres}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="reg-email">
                    Correo electrónico <span className="req-star">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej. familia.vincora@correo.com"
                    maxLength={120}
                    className={errors.email ? 'vc-input vc-input-error' : 'vc-input'}
                  />
                  {errors.email && <p className="field-error">{errors.email}</p>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="reg-ciudad">
                    Ciudad / Distrito <span className="req-star">*</span>
                  </label>
                  <input
                    id="reg-ciudad"
                    type="text"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ej. Iquitos, Punchana, Belén, San Juan"
                    maxLength={80}
                    className={errors.ciudad ? 'vc-input vc-input-error' : 'vc-input'}
                  />
                  {errors.ciudad && <p className="field-error">{errors.ciudad}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="reg-tipo">
                    Tipo de participante <span className="req-star">*</span>
                  </label>
                  <select
                    id="reg-tipo"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    className={errors.tipo ? 'vc-input vc-input-error' : 'vc-input'}
                  >
                    <option value="">Selecciona una opción...</option>
                    {ALLOWED_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.tipo && <p className="field-error">{errors.tipo}</p>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="reg-mensaje">Mensaje o consulta (opcional)</label>
                <textarea
                  id="reg-mensaje"
                  rows={3}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Cuéntanos en qué taller o actividad de VinCora te gustaría participar..."
                  maxLength={500}
                  className="vc-input vc-textarea"
                />
              </div>

              <div className="privacy-check-card">
                <label className="privacy-label">
                  <input
                    type="checkbox"
                    checked={privacidad}
                    onChange={(e) => setPrivacidad(e.target.checked)}
                  />
                  <span>
                    Confirmo mi participación <strong>voluntaria</strong> y acepto el{' '}
                    <strong>Aviso de Privacidad de VinCora</strong> para el registro seguro de mis datos.{' '}
                    <span className="req-star">*</span>
                  </span>
                </label>
                {errors.privacidad && <p className="field-error">{errors.privacidad}</p>}
              </div>

              <button type="submit" className="btn-rosa-caliente submit-cta">
                <HeartIcon size={18} filled />
                <span>INSCRIBIRME A VINCORA</span>
              </button>
            </form>

            {confirmation && (
              <div className="confirm-box animate-fade-up" role="status">
                <div className="confirm-head">
                  <div className="confirm-icon">
                    <CheckCircleIcon size={24} />
                  </div>
                  <div>
                    <span className="tag-turquesa">Inscripción Guardada de Forma Segura</span>
                    <h4>¡Bienvenidos/as a VinCora!</h4>
                    <p>{confirmation.summary}</p>
                  </div>
                </div>
                <div className="confirm-footer">
                  <code>Código de registro: {confirmation.code}</code>
                  <button type="button" onClick={resetForm} className="btn-outline-soft">
                    Registrar otra familia o pareja
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
