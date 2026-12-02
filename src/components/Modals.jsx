import { Fragment, useEffect, useState } from 'react';
import { RESOURCES_CONTENT, SERVICES_MODAL_DATA } from '../data/vincoraData';
import {
  CheckCircleIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  InfoIcon,
  MapPinIcon,
  PauseIcon,
  PhoneIcon,
  PlayIcon,
  RotateCcwIcon,
  XIcon,
} from './Icons';

export function ServiceModal({ serviceKey, onClose, onCopyNumber, copiedKey }) {
  if (!serviceKey || !SERVICES_MODAL_DATA[serviceKey]) return null;
  const data = SERVICES_MODAL_DATA[serviceKey];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-surface modal-card modal-card-lg animate-fade-up">
        <div className="modal-header">
          <div>
            <span className={`service-badge badge-soft-${data.accent}`}>
              <MapPinIcon size={13} /> {data.badge}
            </span>
            <h3 id="service-modal-title" className="modal-title">
              {data.title}
            </h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar ventana" className="modal-close-btn">
            <XIcon size={20} />
          </button>
        </div>

        <div className="modal-body-scroll">
          {serviceKey === 'linea113' && (
            <>
              <div className="info-block info-turquesa">
                <p className="info-kicker">¿Cómo funciona?</p>
                <p>{data.howItWorks}</p>
              </div>
              <div className="info-block">
                <p className="info-kicker">Horario</p>
                <p>{data.schedule}</p>
              </div>
              <div className="info-block">
                <p className="info-kicker">Canales alternativos del MINSA</p>
                <p>{data.alternativesText}</p>
                <div className="inline-actions-wrap">
                  {data.altPhones.map((p) => {
                    const isCopied = copiedKey === `modal-alt-${p.number}`;
                    return (
                      <button
                        key={p.number}
                        type="button"
                        onClick={() => onCopyNumber(p.number, p.label, `modal-alt-${p.number}`)}
                        className="btn-copy-pill btn-copy-turquesa"
                      >
                        {isCopied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                        <span>{isCopied ? 'Copiado' : `Copiar ${p.display}`}</span>
                      </button>
                    );
                  })}
                  <a href={`mailto:${data.email}`} className="btn-outline-soft">
                    Escribir correo
                  </a>
                </div>
              </div>
              <div className="info-block info-link-row">
                <div>
                  <p className="info-kicker">Enlace oficial</p>
                  <p className="info-bold">{data.officialLabel}</p>
                </div>
                <a href={data.officialUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-soft">
                  <ExternalLinkIcon size={14} /> Visitar Gob.pe
                </a>
              </div>
            </>
          )}

          {serviceKey === 'demuna' && (
            <>
              <div className="info-block info-coral">
                <p className="info-kicker">Dirección en Iquitos</p>
                <p>{data.address}</p>
              </div>
              <div className="info-two-cols">
                <div className="info-block">
                  <p className="info-kicker">Teléfono</p>
                  <p className="info-phone-big">{data.phoneDisplay}</p>
                  <div className="inline-actions-wrap">
                    <button
                      type="button"
                      onClick={() => onCopyNumber(data.phoneDial, 'DEMUNA Maynas', 'modal-demuna')}
                      className="btn-copy-pill btn-copy-coral"
                    >
                      {copiedKey === 'modal-demuna' ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                      <span>{copiedKey === 'modal-demuna' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                    <a href={`tel:${data.phoneDial}`} className="btn-call-pill btn-call-coral">
                      <PhoneIcon size={13} /> Llamar
                    </a>
                  </div>
                </div>
                <div className="info-block">
                  <p className="info-kicker">Horario</p>
                  <p>{data.schedule}</p>
                </div>
              </div>
              <div className="info-block">
                <p className="info-kicker">Servicios gratuitos</p>
                <p>{data.services}</p>
              </div>
              <div className="info-block info-link-row">
                <div>
                  <p className="info-kicker">Referencia</p>
                  <p className="info-bold">{data.officialLabel}</p>
                </div>
                <a href={data.officialUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-soft">
                  <ExternalLinkIcon size={14} /> Visitar Gob.pe
                </a>
              </div>
            </>
          )}

          {serviceKey === 'csmc' && (
            <>
              <div className="info-block info-celeste">
                <p className="info-kicker">Requisitos</p>
                <p>{data.requirements}</p>
              </div>
              <div className="info-block">
                <p className="info-kicker">Horario general</p>
                <p>{data.schedule}</p>
              </div>
              <div className="branches-stack">
                <p className="info-kicker">Sedes en Iquitos Metropolitano (GERESA Loreto)</p>
                {data.branches.map((branch) => (
                  <div key={branch.name} className="branch-card">
                    <p>
                      <strong>{branch.name}:</strong> {branch.address}
                    </p>
                    <div className="inline-actions-wrap">
                      {branch.phones.map((ph) => {
                        const cKey = `modal-csmc-${ph.dial}`;
                        return (
                          <Fragment key={ph.dial}>
                            <button
                              type="button"
                              onClick={() => onCopyNumber(ph.dial, branch.name, cKey)}
                              className="btn-copy-pill btn-copy-celeste"
                            >
                              {copiedKey === cKey ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                              <span>{copiedKey === cKey ? 'Copiado' : `Copiar ${ph.display}`}</span>
                            </button>
                            <a href={`tel:${ph.dial}`} className="btn-call-pill btn-call-celeste">
                              <PhoneIcon size={13} /> Llamar {ph.display}
                            </a>
                          </Fragment>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {serviceKey === 'adolescentes' && (
            <>
              <div className="info-block info-turquesa">
                <p className="info-kicker">¿Qué ofrecen?</p>
                <p>{data.offer}</p>
              </div>
              <div className="branches-stack">
                <p className="info-kicker">¿Dónde acudir en Iquitos?</p>
                {data.locations.map((loc) => (
                  <div key={loc.name} className="info-block">
                    <p>
                      <strong>{loc.name}:</strong> {loc.detail}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {serviceKey === 'linea100' && (
            <>
              <div className="info-block info-purpura">
                <p className="info-kicker">¿Cómo funciona?</p>
                <p>{data.howItWorks}</p>
              </div>
              <div className="info-block">
                <p className="info-kicker">¿Qué brinda?</p>
                <p>{data.provides}</p>
              </div>
              <div className="info-block info-purpura">
                <p className="info-kicker">Derivación local en Iquitos</p>
                <p>{data.referral}</p>
              </div>
            </>
          )}

          {serviceKey === 'chat100' && (
            <>
              <div className="info-block info-celeste">
                <p className="info-kicker">Pasos para ingresar</p>
                <ol className="chat-steps-list">
                  <li>
                    Entra desde tu celular o computadora a{' '}
                    <a href={data.url} target="_blank" rel="noopener noreferrer" className="contact-link">
                      {data.urlDisplay}
                    </a>
                    .
                  </li>
                  <li>{data.steps[1]}</li>
                  <li>{data.steps[2]}</li>
                </ol>
              </div>
              <div className="info-block">
                <p className="info-kicker">Horario y alcance</p>
                <p>{data.scheduleAndScope}</p>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          {(serviceKey === 'linea113' || serviceKey === 'linea100') && (
            <>
              <button
                type="button"
                onClick={() => onCopyNumber(data.primaryPhone, data.title, `modal-main-${serviceKey}`)}
                className="btn-copy-pill btn-copy-turquesa"
              >
                {copiedKey === `modal-main-${serviceKey}` ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                <span>{copiedKey === `modal-main-${serviceKey}` ? 'Copiado' : `Copiar ${data.primaryPhone}`}</span>
              </button>
              <a href={`tel:${data.primaryPhone}`} className="btn-morado-pill action-btn">
                <PhoneIcon size={15} /> Llamar al {data.primaryPhone}
              </a>
            </>
          )}
          {serviceKey === 'demuna' && (
            <a href={`tel:${data.phoneDial}`} className="btn-call-pill btn-call-coral">
              <PhoneIcon size={15} /> Llamar {data.phoneDisplay}
            </a>
          )}
          {serviceKey === 'chat100' && (
            <a href={data.url} target="_blank" rel="noopener noreferrer" className="btn-celeste-pill">
              <ExternalLinkIcon size={15} /> Abrir Chat 100
            </a>
          )}
          <button type="button" onClick={onClose} className="btn-outline-soft">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

export function ResourceModal({ resourceKey, onClose, onDownload }) {
  if (!resourceKey || !RESOURCES_CONTENT[resourceKey]) return null;
  const res = RESOURCES_CONTENT[resourceKey];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-surface modal-card modal-card-md animate-fade-up">
        <div className="modal-header">
          <h3 id="resource-modal-title" className="modal-title">
            {res.title}
          </h3>
          <button type="button" onClick={onClose} aria-label="Cerrar ventana" className="modal-close-btn">
            <XIcon size={20} />
          </button>
        </div>
        <pre className="resource-pre">{res.content}</pre>
        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-outline-soft">
            Cerrar
          </button>
          <button type="button" onClick={() => onDownload(resourceKey)} className="btn-morado-pill action-btn">
            <DownloadIcon size={15} /> Descargar archivo
          </button>
        </div>
      </div>
    </div>
  );
}

const TOTAL_CALM_SECONDS = 60;
const BREATH_PHASES = [
  { label: 'Inhala', sub: '4 seg • Toma aire', guide: 'Toma aire suavemente por la nariz (4 segundos)...' },
  {
    label: 'Sostén',
    sub: '4 seg • Mantén calma',
    guide: 'Sostén el aire con suavidad y relaja los hombros (4 segundos)...',
  },
  {
    label: 'Exhala',
    sub: '4 seg • Suelta tensión',
    guide: 'Suelta el aire despacio por la boca (4 segundos)...',
  },
];

export function CalmModal({ onClose }) {
  const [remaining, setRemaining] = useState(TOTAL_CALM_SECONDS);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');
  const elapsed = TOTAL_CALM_SECONDS - remaining;
  const phase = BREATH_PHASES[Math.floor(elapsed / 4) % BREATH_PHASES.length];

  let badgeText = phase.label;
  let subText = phase.sub;
  let guideText = phase.guide;

  if (remaining === 0) {
    badgeText = 'Calma';
    subText = 'Minuto completado';
    guideText = '¡Excelente! Tu mente y corazón están más serenos.';
  } else if (!running) {
    badgeText = remaining === TOTAL_CALM_SECONDS ? 'Listo' : 'Pausado';
    subText = remaining === TOTAL_CALM_SECONDS ? '4 - 4 - 4 Guiado' : 'En pausa';
    guideText =
      remaining === TOTAL_CALM_SECONDS
        ? 'Presiona «Iniciar» o respira suavemente al ritmo del corazón.'
        : 'Cronómetro en pausa. Presiona «Iniciar» para continuar.';
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="calm-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-surface modal-card modal-card-sm calm-card animate-fade-up">
        <div className="calm-top-row">
          <span className="calm-pill">
            <span className="ping-dot-rosa" aria-hidden="true" /> Pausa de Calma • VinCora
          </span>
          <button type="button" onClick={onClose} aria-label="Cerrar ventana de calma" className="modal-close-btn">
            <XIcon size={20} />
          </button>
        </div>

        <h3 id="calm-modal-title" className="calm-title">
          Respira al Latido de tu Corazón
        </h3>
        <p className="calm-sub">Sigue el ritmo suave de respiración 4 - 4 - 4 durante 1 minuto.</p>

        <div className="calm-heart-stage">
          <div className={`calm-heart-wrap ${running ? '' : 'heart-paused'}`}>
            <svg viewBox="0 0 240 220" className="calm-heart-svg" aria-hidden="true">
              <defs>
                <linearGradient id="vincoraHeartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6F61" />
                  <stop offset="48%" stopColor="#FF007F" />
                  <stop offset="100%" stopColor="#7E22CE" />
                </linearGradient>
              </defs>
              <path
                d="M120 202 C115 202 36 140 16 96 C-4 52 24 14 66 14 C92 14 110 30 120 46 C130 30 148 14 174 14 C216 14 244 52 224 96 C204 140 125 202 120 202 Z"
                fill="url(#vincoraHeartGradient)"
                opacity="0.18"
                transform="scale(1.06) translate(-7, -5)"
              />
              <path
                d="M120 202 C115 202 36 140 16 96 C-4 52 24 14 66 14 C92 14 110 30 120 46 C130 30 148 14 174 14 C216 14 244 52 224 96 C204 140 125 202 120 202 Z"
                fill="url(#vincoraHeartGradient)"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
            <div className="calm-heart-overlay">
              <span className="calm-phase-badge">{badgeText}</span>
              <div className="calm-timer-digits">
                {mins}:{secs}
              </div>
              <span className="calm-phase-sub">{subText}</span>
            </div>
          </div>

          <p className="calm-guide-pill">{guideText}</p>
        </div>

        <div className="calm-controls-grid">
          <button
            type="button"
            disabled={running || remaining === 0}
            onClick={() => setRunning(true)}
            className="calm-ctrl calm-ctrl-start"
          >
            <PlayIcon size={15} /> Iniciar
          </button>
          <button
            type="button"
            disabled={!running}
            onClick={() => setRunning(false)}
            className="calm-ctrl calm-ctrl-pause"
          >
            <PauseIcon size={15} /> Pausar
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setRemaining(TOTAL_CALM_SECONDS);
            }}
            className="calm-ctrl calm-ctrl-reset"
          >
            <RotateCcwIcon size={15} /> Reiniciar
          </button>
        </div>

        <button type="button" onClick={onClose} className="btn-morado-pill calm-done-btn">
          <CheckCircleIcon size={16} /> Cerrar y volver a VinCora
        </button>
      </div>
    </div>
  );
}

export function CalmPauseButton({ onClick }) {
  return (
    <div className="calm-fab-wrap">
      <button
        type="button"
        onClick={onClick}
        title="Abrir Pausa de Calma con cronómetro dentro del corazón"
        className="btn-pausa-pastel calm-fab"
      >
        <div className="calm-fab-heart-circle" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="22" height="22" className="animate-heartbeat icon-rosa" fill="currentColor">
            <path d="M16 28.5 C15.4 28.5 6.5 20.3 3.2 15.2 C-0.3 9.8 1.4 3.8 6.8 2.3 C11.2 1.1 14.5 4.5 16 6.5 C17.5 4.5 20.8 1.1 25.2 2.3 C30.6 3.8 32.3 9.8 28.8 15.2 C25.5 20.3 16.6 28.5 16 28.5 Z" />
          </svg>
        </div>
        <div className="calm-fab-labels">
          <span className="calm-fab-title">
            Pausa de Calma <span className="ping-dot-rosa" aria-hidden="true" />
          </span>
          <span className="calm-fab-sub">Respira al ritmo del corazón</span>
        </div>
      </button>
    </div>
  );
}

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast-box animate-fade-up" role="status" aria-live="polite">
      <InfoIcon size={18} className="icon-coral" />
      <p>{message}</p>
    </div>
  );
}
