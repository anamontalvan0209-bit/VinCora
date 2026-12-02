import { useState } from 'react';
import {
  ASSERTIVE_TABS,
  HF_SCENARIOS,
  MYTHS_DATA,
  QUIZ_DATA,
  RESOURCES_CONTENT,
  TERMOMETRO_DATA,
} from '../data/vincoraData';
import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircleIcon,
  CompassIcon,
  DownloadIcon,
  GaugeIcon,
  HeartHandshakeIcon,
  HeartIcon,
  RotateCcwIcon,
  ScaleIcon,
  SparklesIcon,
} from './Icons';

export default function InteractiveToolsSection({ onPreviewResource, onDownloadResource, onShowToast }) {
  // 1. Test de Hábitos Familiares
  const [hfIdx, setHfIdx] = useState(0);
  const [hfSelected, setHfSelected] = useState(null);
  const [hfScore, setHfScore] = useState(0);
  const [hfDone, setHfDone] = useState(false);

  // 2. Pestañas Comunicación Asertiva
  const [assertTab, setAssertTab] = useState('yo');

  // 3. Termómetro de Armonía
  const [termIdx, setTermIdx] = useState(0);

  // 4. Simulador de Corresponsabilidad
  const [name1, setName1] = useState('Integrante 1');
  const [name2, setName2] = useState('Integrante 2');
  const [clean1, setClean1] = useState(10);
  const [clean2, setClean2] = useState(4);
  const [cook1, setCook1] = useState(11);
  const [cook2, setCook2] = useState(5);
  const [care1, setCare1] = useState(10);
  const [care2, setCare2] = useState(6);

  // 5. Mitos y Realidades (set de IDs volteados)
  const [flippedMyths, setFlippedMyths] = useState({});

  // 6. Trivia VinCora
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Handlers Test de Hábitos
  const currentHf = HF_SCENARIOS[hfIdx];
  const handleHfSelect = (idx) => {
    if (hfSelected !== null) return;
    setHfSelected(idx);
    if (currentHf.options[idx].isCorrect) {
      setHfScore((s) => s + 1);
    }
  };
  const nextHf = () => {
    if (hfIdx < HF_SCENARIOS.length - 1) {
      setHfIdx((i) => i + 1);
      setHfSelected(null);
    } else {
      setHfDone(true);
    }
  };
  const restartHf = () => {
    setHfIdx(0);
    setHfSelected(null);
    setHfScore(0);
    setHfDone(false);
  };

  // Cálculos Simulador
  const label1 = name1.trim() || 'Integrante 1';
  const label2 = name2.trim() || 'Integrante 2';
  const total1 = clean1 + cook1 + care1;
  const total2 = clean2 + cook2 + care2;
  const sum = total1 + total2;
  const pct1 = sum === 0 ? 50 : Math.round((total1 / sum) * 100);
  const pct2 = sum === 0 ? 50 : 100 - pct1;
  const isBalanced = Math.abs(pct1 - pct2) <= 12;
  const overloaded = pct1 > pct2 ? label1 : label2;
  const diffHrs = Math.abs(total1 - total2);

  const applyPreset5050 = () => {
    setClean1(7);
    setClean2(7);
    setCook1(8);
    setCook2(8);
    setCare1(8);
    setCare2(8);
    onShowToast('¡Escenario 50/50 aplicado! Observa cómo se equilibra el tiempo semanal.');
  };

  const toggleMyth = (id) => {
    setFlippedMyths((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Handlers Trivia
  const currentQuiz = QUIZ_DATA[quizIdx];
  const handleQuizSelect = (idx) => {
    if (quizSelected !== null) return;
    setQuizSelected(idx);
    if (idx === currentQuiz.correct) {
      setQuizScore((s) => s + 1);
    }
  };
  const nextQuiz = () => {
    if (quizIdx < QUIZ_DATA.length - 1) {
      setQuizIdx((i) => i + 1);
      setQuizSelected(null);
    } else {
      setQuizDone(true);
    }
  };
  const restartQuiz = () => {
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  const activeTerm = TERMOMETRO_DATA[termIdx];
  const activeTab = ASSERTIVE_TABS[assertTab];

  const renderTermZone = (zoneKey, num, title, sub, pillText) => {
    const items = TERMOMETRO_DATA.map((item, idx) => ({ ...item, idx })).filter((x) => x.zone === zoneKey);
    return (
      <div className={`glass-surface term-zone-card term-zone-${zoneKey}`}>
        <div className="term-zone-head">
          <div className="term-zone-title-wrap">
            <span className={`term-num term-num-${zoneKey}`}>{num}</span>
            <div>
              <h3>{title}</h3>
              <p>{sub}</p>
            </div>
          </div>
          <span className={`term-pill term-pill-${zoneKey}`}>{pillText}</span>
        </div>
        <div className="term-buttons-grid">
          {items.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setTermIdx(item.idx)}
              className={`term-step-btn term-step-${zoneKey} ${termIdx === item.idx ? 'active' : ''}`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* SECCIÓN: HÁBITOS FAMILIARES Y DIÁLOGO ASERTIVO */}
      <section id="habitos-familiares" className="section-vc">
        <div className="container-vc">
          <div className="section-header-vc">
            <span className="section-pill-vc">
              <HeartHandshakeIcon size={15} className="icon-coral" /> Convivencia y Crianza Positiva
            </span>
            <h2 className="section-title-vc">Hábitos de Vínculos de Corazón y Diálogo Asertivo</h2>
            <p className="section-subtitle-vc">
              El desarrollo emocional en el hogar florece cuando existe escucha activa, acuerdos claros y tiempo libre de
              pantallas.
            </p>
          </div>

          {/* Test de Hábitos */}
          <div className="glass-surface panel-pad mb-block">
            <div className="panel-head-row">
              <div className="panel-head-left">
                <div className="btn-morado-pill icon-box-lg">
                  <SparklesIcon size={24} />
                </div>
                <div>
                  <span className="kicker-coral">Autoevaluación Práctica • VinCora</span>
                  <h3 className="panel-title">Test: ¿Qué tan saludables son nuestras rutinas en casa?</h3>
                  <p className="panel-sub">
                    Explora 6 situaciones cotidianas del hogar y recibe recomendaciones para fortalecer los vínculos de
                    corazón.
                  </p>
                </div>
              </div>
              <span className="step-pill">
                {hfDone ? 'Completado' : `Escena ${hfIdx + 1} de ${HF_SCENARIOS.length}`}
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${((hfDone ? HF_SCENARIOS.length : hfIdx + 1) / HF_SCENARIOS.length) * 100}%` }}
              />
            </div>

            {!hfDone ? (
              <div className="quiz-stage">
                <div className="glass-card question-box">
                  <span className="tag-celeste">{currentHf.category}</span>
                  <h4>{currentHf.question}</h4>
                </div>

                <div className="options-grid-3">
                  {currentHf.options.map((opt, idx) => {
                    let stateClass = '';
                    if (hfSelected !== null) {
                      if (opt.isCorrect) stateClass = 'opt-correct';
                      else if (idx === hfSelected) stateClass = 'opt-wrong';
                      else stateClass = 'opt-dim';
                    }
                    return (
                      <button
                        key={opt.text}
                        type="button"
                        disabled={hfSelected !== null}
                        onClick={() => handleHfSelect(idx)}
                        className={`option-tile ${stateClass}`}
                      >
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {hfSelected !== null && (
                  <div
                    className={`feedback-box ${
                      currentHf.options[hfSelected].isCorrect ? 'fb-ok' : 'fb-warn'
                    }`}
                  >
                    {currentHf.feedback}
                  </div>
                )}

                <div className="quiz-footer-row">
                  <span className="score-inline">
                    <CheckCircleIcon size={16} className="icon-turquesa" />
                    Hábitos fortalecidos: <strong>{hfScore}</strong>
                  </span>
                  {hfSelected !== null && (
                    <button type="button" onClick={nextHf} className="btn-morado-pill next-btn">
                      {hfIdx < HF_SCENARIOS.length - 1 ? 'Siguiente escena' : 'Ver resumen de vínculos'}
                      <ArrowRightIcon size={16} />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="result-center">
                <div className="result-badge-icon">
                  <AwardIcon size={34} />
                </div>
                <span className="tag-turquesa">Diagnóstico de Vínculos de Corazón</span>
                <h4 className="result-title">
                  {hfScore >= 5
                    ? `¡Vínculos de corazón en armonía! (${hfScore}/${HF_SCENARIOS.length} prácticas saludables)`
                    : `Buen punto de partida (${hfScore}/${HF_SCENARIOS.length} prácticas saludables)`}
                </h4>
                <p className="result-desc">
                  {hfScore >= 5
                    ? 'Reconoces con claridad las rutinas afectivas, los límites respetuosos y el acompañamiento que impulsan el desarrollo saludable.'
                    : 'Pequeños cambios cotidianos —como cenar sin pantallas o validar las emociones— transforman positivamente la convivencia.'}
                </p>
                <div className="glass-card tips-card">
                  <p className="tips-heading">3 hábitos clave VinCora para esta semana:</p>
                  <p>• <strong>Conexión diaria:</strong> Dediquen al menos 15 minutos sin teléfonos a conversar o jugar en familia o pareja.</p>
                  <p>• <strong>Calma y claridad:</strong> Acompañen las emociones difíciles con paciencia antes de corregir.</p>
                  <p>• <strong>Equilibrio compartido:</strong> Distribuyan las tareas del hogar para que todos descansen y crezcan.</p>
                </div>
                <div className="result-actions">
                  <button type="button" onClick={restartHf} className="btn-morado-pill action-btn">
                    <RotateCcwIcon size={16} /> Repetir Test
                  </button>
                  <a href="#contacto" className="btn-soft-coral action-btn">
                    Ir a Inscripciones
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Comunicación Asertiva */}
          <div className="glass-surface panel-pad">
            <div className="assertive-head">
              <div>
                <span className="tag-celeste">Comunicación Asertiva y Vínculos de Corazón</span>
                <h3 className="panel-title">Claves para conversar, escuchar y llegar a acuerdos en casa</h3>
              </div>
              <button
                type="button"
                onClick={() => onDownloadResource('asertividad')}
                className="btn-celeste-pill"
              >
                <DownloadIcon size={16} /> Descargar Guía de Diálogo
              </button>
            </div>

            <div className="tabs-row" role="tablist" aria-label="Claves de comunicación asertiva">
              {Object.entries(ASSERTIVE_TABS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={assertTab === key}
                  onClick={() => setAssertTab(key)}
                  className={assertTab === key ? 'btn-morado-pill tab-pill' : 'tab-pill tab-pill-idle'}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="glass-card assertive-panel" role="tabpanel">
              <h4>{activeTab.title}</h4>
              <p className="assertive-desc">{activeTab.desc}</p>
              <div className="compare-grid">
                <div className="compare-bad">{activeTab.bad}</div>
                <div className="compare-good">{activeTab.good}</div>
              </div>
              <div className="formula-pill">💡 {activeTab.formula}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN: TERMÓMETRO DE ARMONÍA */}
      <section id="termometro-armonia" className="section-vc">
        <div className="container-vc">
          <div className="section-header-vc">
            <span className="section-pill-vc">
              <GaugeIcon size={15} className="icon-turquesa" /> Termómetro de Vínculos de Corazón
            </span>
            <h2 className="section-title-vc">Termómetro de Convivencia y Armonía en el Hogar</h2>
            <p className="section-subtitle-vc">
              El clima emocional de una familia o pareja se construye todos los días.{' '}
              <strong>Haz clic en cualquier indicador</strong> para descubrir qué acción práctica puedes aplicar hoy.
            </p>
          </div>

          <div className="term-layout">
            <div className="term-zones-col">
              {renderTermZone(
                'turquesa',
                1,
                'Zona Turquesa: Hábitos que nutren el desarrollo',
                'Prácticas cotidianas que fortalecen la confianza, la autoestima y la unión',
                'Clima Saludable'
              )}
              {renderTermZone(
                'coral',
                2,
                'Zona Coral: Señales de cansancio y desconexión',
                'Momentos de estrés cotidiano que piden una pausa y reajuste de rutinas',
                'Pausa y Ajuste'
              )}
              {renderTermZone(
                'purpura',
                3,
                'Zona Púrpura: Cuando conviene pedir orientación',
                'Situaciones donde conversar con un psicólogo o tutor fortalece los vínculos',
                'Red de Apoyo'
              )}
            </div>

            <div className="term-detail-col">
              <div className="term-detail-card">
                <div className="term-detail-top">
                  <span className={`term-detail-badge badge-${activeTerm.zone}`}>{activeTerm.badge}</span>
                  <HeartIcon size={20} filled className="icon-coral" />
                </div>
                <div>
                  <h3>{activeTerm.title}</h3>
                  <p className="term-detail-why">{activeTerm.why}</p>
                </div>
                <div className="term-detail-action-box">
                  <h4>
                    <CompassIcon size={16} className="icon-turquesa" /> Práctica sugerida para hoy
                  </h4>
                  <p>{activeTerm.action}</p>
                </div>
                <div className="term-detail-footer">
                  <a href="#directorio-bienestar" className="term-cta-coral">
                    Orientación en Iquitos
                  </a>
                  <button type="button" onClick={() => setTermIdx(6)} className="term-cta-ghost">
                    Ver señal de desgaste
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN: CORRESPONSABILIDAD + MITOS Y REALIDADES */}
      <section id="corresponsabilidad" className="section-vc">
        <div className="container-vc">
          <div className="section-header-vc">
            <span className="section-pill-vc">
              <ScaleIcon size={15} className="icon-celeste" /> Equilibrio y Vínculos de Corazón
            </span>
            <h2 className="section-title-vc">Simulador de Corresponsabilidad y Tiempo Compartido</h2>
            <p className="section-subtitle-vc">
              Un hogar saludable cuida el descanso y desarrollo de todos sus integrantes. Ajusta las horas semanales para
              visualizar el equilibrio.
            </p>
          </div>

          <div className="glass-surface panel-pad mb-block">
            <div className="sim-grid">
              <div className="sim-controls-col">
                <div className="glass-card sim-names-grid">
                  <div>
                    <label htmlFor="sim-name-1" className="sim-label-p1">
                      Integrante 1 (ej. Madre / Pareja A)
                    </label>
                    <input
                      id="sim-name-1"
                      type="text"
                      value={name1}
                      onChange={(e) => setName1(e.target.value)}
                      className="sim-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="sim-name-2" className="sim-label-p2">
                      Integrante 2 (ej. Padre / Pareja B)
                    </label>
                    <input
                      id="sim-name-2"
                      type="text"
                      value={name2}
                      onChange={(e) => setName2(e.target.value)}
                      className="sim-input sim-input-celeste"
                    />
                  </div>
                </div>

                {[
                  {
                    title: 'Orden, limpieza y ambiente saludable',
                    v1: clean1,
                    s1: setClean1,
                    v2: clean2,
                    s2: setClean2,
                    id: 'clean',
                  },
                  {
                    title: 'Alimentación nutritiva y compras del hogar',
                    v1: cook1,
                    s1: setCook1,
                    v2: cook2,
                    s2: setCook2,
                    id: 'cook',
                  },
                  {
                    title: 'Acompañamiento escolar, juego y cuidado',
                    v1: care1,
                    s1: setCare1,
                    v2: care2,
                    s2: setCare2,
                    id: 'care',
                  },
                ].map((row) => (
                  <div key={row.id} className="glass-card sim-row-card">
                    <div className="sim-row-head">
                      <strong>{row.title}</strong>
                      <span>Horas / semana</span>
                    </div>
                    <div className="sim-sliders-grid">
                      <div>
                        <div className="sim-slider-meta sim-meta-p1">
                          <span>{label1}</span>
                          <span>{row.v1} h</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="25"
                          value={row.v1}
                          onChange={(e) => row.s1(Number(e.target.value))}
                          aria-label={`${row.title} para ${label1}`}
                          className="vc-range"
                        />
                      </div>
                      <div>
                        <div className="sim-slider-meta sim-meta-p2">
                          <span>{label2}</span>
                          <span>{row.v2} h</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="25"
                          value={row.v2}
                          onChange={(e) => row.s2(Number(e.target.value))}
                          aria-label={`${row.title} para ${label2}`}
                          className="vc-range vc-range-celeste"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button type="button" onClick={applyPreset5050} className="btn-soft-turquesa">
                  <CheckCircleIcon size={16} /> Simular equilibrio saludable (50/50)
                </button>
              </div>

              <div className="glass-card sim-result-card">
                <div className="sim-result-head">
                  <span className="kicker-coral">Balance Semanal de Vínculos</span>
                  <h3>Distribución en el Hogar</h3>
                </div>

                <div className="sim-bar-wrap">
                  <div className="sim-bar-labels">
                    <span className="sim-meta-p1">
                      {label1}: {pct1}% ({total1}h)
                    </span>
                    <span className="sim-meta-p2">
                      {pct2}% ({total2}h)
                    </span>
                  </div>
                  <div className="sim-bar-track" aria-label={`Distribución ${pct1}% y ${pct2}%`}>
                    <div className="sim-bar-p1" style={{ width: `${pct1}%` }} />
                    <div className="sim-bar-p2" style={{ width: `${pct2}%` }} />
                  </div>
                </div>

                <div className={`sim-diagnosis ${isBalanced ? 'sim-diag-ok' : 'sim-diag-warn'}`}>
                  <h4>
                    {isBalanced
                      ? '¡Excelente equilibrio en vínculos de corazón!'
                      : `Oportunidad de equilibrar tiempos en ${overloaded}`}
                  </h4>
                  <p>
                    {isBalanced
                      ? `${label1} (${pct1}%) y ${label2} (${pct2}%) comparten de manera justa las rutinas y el cuidado del hogar, favoreciendo el descanso y la armonía.`
                      : `${overloaded} dedica ${diffHrs} horas más por semana a las tareas del hogar. Redistribuir estas actividades brindará más descanso y tiempo de calidad para todos.`}
                  </p>
                </div>

                <div className="sim-tips">
                  <p className="sim-tips-label">Sugerencias para la familia o pareja:</p>
                  <ul>
                    <li>• Turnen responsabilidades semanales e involucren a hijas e hijos según su edad.</li>
                    <li>• Reserven un bloque fijo de descanso y recreación cada fin de semana.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Muro Mitos y Realidades */}
          <div id="mitos-crianza" className="scroll-anchor">
            <div className="section-header-vc">
              <span className="section-pill-vc">Muro Educativo VinCora</span>
              <h3 className="section-title-vc">Mitos y Realidades sobre Vínculos y Desarrollo Saludable</h3>
              <p className="section-subtitle-vc">
                <strong>Haz clic o presiona Enter en cada tarjeta</strong> para voltearla y conocer lo que favorece el
                crecimiento emocional en familia o pareja.
              </p>
            </div>

            <div className="myths-grid">
              {MYTHS_DATA.map((item) => {
                const isFlipped = Boolean(flippedMyths[item.id]);
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`Voltear tarjeta Mito ${item.id}`}
                    onClick={() => toggleMyth(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleMyth(item.id);
                      }
                    }}
                    className={`flip-card ${isFlipped ? 'flipped' : ''}`}
                  >
                    <div className="flip-card-inner">
                      <div className={`flip-card-front myth-front myth-${item.variant}`}>
                        <div className="myth-top">
                          <span className="myth-badge">Mito #{item.id}</span>
                          <RotateCcwIcon size={17} />
                        </div>
                        <h4 className="myth-question">{item.mythTitle}</h4>
                        <p className="myth-hint">Toca para descubrir la realidad →</p>
                      </div>
                      <div className={`flip-card-back myth-back myth-back-${item.variant}`}>
                        <div className="myth-top">
                          <span className="reality-badge">Realidad</span>
                          <CheckCircleIcon size={18} className="icon-turquesa" />
                        </div>
                        <p className="reality-text">
                          <strong>{item.realityLead}</strong> {item.realityBody}
                        </p>
                        <span className="reality-tag">{item.tag}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN: CAJA DE HERRAMIENTAS (TRIVIA + GUÍAS DESCARGABLES) */}
      <section id="caja-herramientas" className="section-vc">
        <div className="container-vc">
          <div className="section-header-vc">
            <span className="section-pill-vc">
              <SparklesIcon size={15} className="icon-coral" /> Caja de Herramientas VinCora
            </span>
            <h2 className="section-title-vc">Aprende Jugando y Recursos para Familias y Docentes</h2>
            <p className="section-subtitle-vc">
              Pon a prueba tus conocimientos sobre vínculos de corazón y descarga guías prácticas para aplicar en
              hogares y escuelas de Iquitos - Loreto.
            </p>
          </div>

          <div className="toolbox-grid">
            {/* Trivia */}
            <div className="glass-surface panel-pad">
              <div className="quiz-header">
                <div className="quiz-header-left">
                  <div className="btn-morado-pill icon-box-md">
                    <AwardIcon size={20} />
                  </div>
                  <div>
                    <h3>Trivia VinCora: Vínculos y Crianza</h3>
                    <p>5 preguntas rápidas con retroalimentación</p>
                  </div>
                </div>
                <span className="step-pill">
                  {quizDone ? 'Listo' : `${quizIdx + 1} / ${QUIZ_DATA.length}`}
                </span>
              </div>

              {!quizDone ? (
                <div className="quiz-body-col">
                  <h4 className="quiz-q-title">{currentQuiz.question}</h4>
                  <div className="quiz-opts-col">
                    {currentQuiz.options.map((opt, idx) => {
                      let stateClass = '';
                      if (quizSelected !== null) {
                        if (idx === currentQuiz.correct) stateClass = 'opt-correct';
                        else if (idx === quizSelected) stateClass = 'opt-wrong';
                        else stateClass = 'opt-dim';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={quizSelected !== null}
                          onClick={() => handleQuizSelect(idx)}
                          className={`quiz-opt-btn ${stateClass}`}
                        >
                          <span className="quiz-letter">{String.fromCharCode(65 + idx)}</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSelected !== null && (
                    <div
                      className={`feedback-box ${
                        quizSelected === currentQuiz.correct ? 'fb-ok' : 'fb-warn'
                      }`}
                    >
                      {currentQuiz.explanation}
                    </div>
                  )}

                  <div className="quiz-footer-row">
                    <span className="score-inline">Aciertos: {quizScore}</span>
                    {quizSelected !== null && (
                      <button type="button" onClick={nextQuiz} className="btn-morado-pill next-btn">
                        {quizIdx < QUIZ_DATA.length - 1 ? 'Siguiente' : 'Ver resultado'}
                        <ArrowRightIcon size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="result-center">
                  <div className="result-badge-icon">
                    <AwardIcon size={30} />
                  </div>
                  <h4>¡Reto completado!</h4>
                  <p className="quiz-final-score">
                    Obtuviste {quizScore} de {QUIZ_DATA.length} aciertos
                  </p>
                  <p className="result-desc">
                    {quizScore >= 4
                      ? '¡Excelente! Tienes herramientas muy sólidas para cultivar vínculos de corazón y desarrollo saludable.'
                      : '¡Buen trabajo! Te invitamos a explorar el Termómetro y el Muro de Mitos y Realidades.'}
                  </p>
                  <button type="button" onClick={restartQuiz} className="btn-morado-pill action-btn">
                    <RotateCcwIcon size={16} /> Volver a jugar
                  </button>
                </div>
              )}
            </div>

            {/* Guías descargables */}
            <div className="guides-col">
              <div className="guides-head">
                <h3>Guías Descargables VinCora</h3>
                <p>
                  Descarga materiales listos para imprimir o compartir en reuniones familiares, encuentros de pareja y
                  tutorías escolares en Iquitos - Loreto.
                </p>
              </div>

              {['crianza', 'docentes', 'pacto'].map((key) => {
                const res = RESOURCES_CONTENT[key];
                return (
                  <article key={key} className="glass-card glass-card-hover guide-card">
                    <span className={`guide-badge guide-badge-${res.accent}`}>{res.badge}</span>
                    <h4>{res.title}</h4>
                    <p>{res.desc}</p>
                    <div className="guide-actions">
                      <button
                        type="button"
                        onClick={() => onPreviewResource(key)}
                        className="btn-outline-soft"
                      >
                        Vista previa
                      </button>
                      <button
                        type="button"
                        onClick={() => onDownloadResource(key)}
                        className={`btn-guide-dl btn-dl-${res.accent}`}
                      >
                        <DownloadIcon size={14} /> Descargar guía
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
