import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import styles from './v2.module.css';
import { asset, CONTACT, DIPLOMAS, FAQS, HIGHLIGHTS, SERVICES, ServiceIcon, TIPS } from './data';
import { EASE, MorphShape, Reveal, ZoomTitle } from './Motion';

/* ---------- Lo principal ---------- */
export const Highlights: React.FC = () => (
    <section aria-labelledby="t-principal" className={styles.sectionPad}>
        <MorphShape className={styles.shape} style={{ right: -140, top: 40, width: 420, height: 420, background: 'var(--mint-light)' }} />
        <div className={styles.container} style={{ position: 'relative' }}>
            <div id="t-principal">
                <ZoomTitle className={styles.h2} origin="0 50%">
                    Lo principal.
                </ZoomTitle>
            </div>
            <div className={styles.statsGrid}>
                {HIGHLIGHTS.map((h, i) => (
                    <Reveal key={h.value} delay={i * 0.08} className={`${styles.stat} ${i % 2 ? styles.cream : styles.mint}`}>
                        <p className={styles.statValue}>{h.value}</p>
                        <p className={styles.statText}>
                            <b>{h.strong}</b> {h.text}
                        </p>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

/* ---------- Conóceme ---------- */
export const About: React.FC = () => (
    <section id="conoceme" className={`${styles.sectionPad} ${styles.aboutBg}`}>
        <div className={`${styles.container} ${styles.aboutGrid}`}>
            <Reveal className={styles.aboutPhoto}>
                <img src={asset('/images/maria-jose-hurtado-office.png')} alt="María José Hurtado" loading="lazy" />
            </Reveal>
            <Reveal delay={0.12} className={styles.aboutText}>
                <p className={styles.eyebrow}>Hola, soy</p>
                <h2 className={styles.h2} style={{ marginTop: 8 }}>
                    María José Hurtado.
                </h2>
                <p className={styles.lead} style={{ marginTop: 20 }}>
                    Coach Nutricional y Emocional.
                </p>
                <blockquote className={styles.quote}>
                    “Te ayudaré a conseguir tu meta. Contacta conmigo sin ningún compromiso para obtener más información.”
                </blockquote>
                <div className={styles.aboutLinks}>
                    <a className={styles.link} href="#formacion">
                        Ver mi formación ›
                    </a>
                    <a className={styles.link} href={CONTACT.phoneHref}>
                        {CONTACT.phone} ›
                    </a>
                </div>
            </Reveal>
        </div>
    </section>
);

/* ---------- Método ---------- */
const Icon: React.FC<{ name: ServiceIcon; color: string }> = ({ name, color }) => {
    const paths: Record<ServiceIcon, React.ReactNode> = {
        heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
        clock: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </>
        ),
        bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z" />,
        menu: <path d="M5 3v8a2 2 0 0 0 2 2v8M9 3v8a2 2 0 0 1-2 2M7 3v6M17 21V3c-2 1-3 4-3 7s1 4 3 4" />,
        target: (
            <>
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1" />
            </>
        ),
        tag: (
            <>
                <path d="M20 12l-8 8-9-9V3h8z" />
                <circle cx="7.5" cy="7.5" r="1.2" />
            </>
        ),
    };
    return (
        <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {paths[name]}
        </svg>
    );
};

const toneClass = { dark: styles.toneDark, green: styles.toneGreen, mint: styles.mint, cream: styles.cream };

export const Method: React.FC = () => (
    <section id="metodo" className={styles.sectionPad}>
        <div className={styles.container}>
            <div className={styles.center}>
                <ZoomTitle className={styles.h2}>¿Cómo lo conseguiremos?</ZoomTitle>
                <p className={styles.lead} style={{ margin: '18px auto 0', maxWidth: 640 }}>
                    Trabajaremos juntos para alcanzar tus objetivos de manera personalizada y efectiva.
                </p>
            </div>
            <div className={styles.cards}>
                {SERVICES.map((s, i) => (
                    <Reveal key={s.title} delay={(i % 3) * 0.1}>
                        <div className={`${styles.card} ${toneClass[s.tone]}`}>
                            <Icon name={s.icon} color={s.tone === 'dark' ? '#f5e9c0' : s.tone === 'green' ? '#ffffff' : '#2e7d32'} />
                            <div>
                                <h3 className={styles.cardTitle}>{s.title}</h3>
                                <p className={styles.cardText}>{s.text}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

/* ---------- Consejos + reseñas ---------- */
const Arrow: React.FC<{ dir: 'left' | 'right'; color: string }> = ({ dir, color }) => (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
        <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
);

const Star = () => (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#F2B705">
        <path d="M12 2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9 7.1 14l-5-4.8 6.9-.9z" />
    </svg>
);

export const Tips: React.FC = () => {
    const reduce = useReducedMotion();
    const [i, setI] = useState(0);
    const [tick, setTick] = useState(0);
    const go = (n: number) => {
        setI((n + TIPS.length) % TIPS.length);
        setTick((t) => t + 1); // reinicia el temporizador
    };
    useEffect(() => {
        if (reduce) return;
        const id = setInterval(() => setI((v) => (v + 1) % TIPS.length), 6000);
        return () => clearInterval(id);
    }, [reduce, tick]);

    return (
        <section id="consejos" aria-labelledby="t-consejos" className={`${styles.sectionPad} ${styles.tipsBg}`}>
            <MorphShape className={styles.shape} style={{ left: '55%', top: 60, width: 560, height: 560, background: 'var(--green)' }} />
            <div className={styles.container} style={{ position: 'relative', padding: 0 }}>
                <div className={styles.tipsHead}>
                    <h2 id="t-consejos" className={styles.tipsLabel}>
                        Un consejo para hoy · {i + 1} de {TIPS.length}
                    </h2>
                    <div className={styles.arrows}>
                        <button type="button" className={styles.arrow} aria-label="Consejo anterior" onClick={() => go(i - 1)}>
                            <Arrow dir="left" color="#ffffff" />
                        </button>
                        <button type="button" className={`${styles.arrow} ${styles.arrowSolid}`} aria-label="Consejo siguiente" onClick={() => go(i + 1)}>
                            <Arrow dir="right" color="#1b5e20" />
                        </button>
                    </div>
                </div>
                <div className={styles.tipBox} aria-live="polite">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={i}
                            className={styles.tip}
                            initial={reduce ? false : { opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? undefined : { opacity: 0, y: -20 }}
                            transition={{ duration: 0.6, ease: EASE }}
                        >
                            “{TIPS[i]}”
                        </motion.p>
                    </AnimatePresence>
                </div>
                <div className={styles.dots}>
                    {TIPS.map((_, n) => (
                        <button key={n} type="button" className={`${styles.dot} ${n === i ? styles.dotOn : ''}`} aria-label={`Consejo ${n + 1}`} aria-current={n === i} onClick={() => go(n)}>
                            <span />
                        </button>
                    ))}
                </div>
                <Reveal className={styles.review}>
                    <div className={styles.reviewLeft}>
                        <div className={styles.stars}>
                            <Star />
                            <Star />
                            <Star />
                            <Star />
                            <Star />
                        </div>
                        <div>
                            <p className={styles.reviewTitle}>¿Estás contento con los resultados?</p>
                            <p className={styles.reviewText}>¡Cuéntanos tu experiencia en Google!</p>
                        </div>
                    </div>
                    <a className={`${styles.btn} ${styles.btnGreen}`} href={CONTACT.review} target="_blank" rel="noopener noreferrer">
                        Dejar una reseña
                    </a>
                </Reveal>
            </div>
        </section>
    );
};

/* ---------- Formación: carrusel con el diploma activo en grande ---------- */
const offsetFor = (i: number, active: number, n: number) => {
    let d = (((i - active) % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
};

export const Certificates: React.FC = () => {
    const reduce = useReducedMotion();
    const n = DIPLOMAS.length;
    const [active, setActive] = useState(0);
    const dragged = useRef(false);
    const go = (i: number) => setActive(((i % n) + n) % n);
    const current = DIPLOMAS[active];
    const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 240, damping: 30 };

    return (
        <section id="formacion" className={styles.sectionPad}>
            <Reveal className={styles.container}>
                <div className={styles.certHead}>
                    <div>
                        <h2 className={styles.h2}>
                            Mis certificados
                            <br />y formación.
                        </h2>
                        <p className={styles.lead} style={{ marginTop: 20, maxWidth: 640 }}>
                            Aquí puedes ver alguno de los estudios, títulos y certificaciones que he obtenido para seguir creciendo en el mundo de la nutrición. Cada uno de ellos me
                            ayudará a ofrecerte siempre los mejores consejos y soluciones.
                        </p>
                    </div>
                    <p className={styles.certCount} aria-hidden="true">
                        <span>{String(active + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
                    </p>
                </div>
            </Reveal>

            <Reveal delay={0.1}>
                <motion.div
                    className={styles.stage}
                    role="region"
                    aria-roledescription="carrusel"
                    aria-label="Certificados y formación"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') go(active + 1);
                        if (e.key === 'ArrowLeft') go(active - 1);
                    }}
                    onPanStart={() => {
                        dragged.current = true;
                    }}
                    onPanEnd={(_, info) => {
                        if (info.offset.x < -50) go(active + 1);
                        else if (info.offset.x > 50) go(active - 1);
                        setTimeout(() => (dragged.current = false), 50);
                    }}
                >
                    {DIPLOMAS.map((d, i) => {
                        const off = offsetFor(i, active, n);
                        const dist = Math.abs(off);
                        const isActive = off === 0;
                        return (
                            <motion.a
                                key={d.src}
                                href={asset(d.src)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.slide}
                                aria-label={isActive ? `Abrir diploma: ${d.title}` : `Ver diploma: ${d.title}`}
                                aria-hidden={dist > 2}
                                tabIndex={dist > 2 ? -1 : 0}
                                draggable={false}
                                onClick={(e) => {
                                    if (dragged.current || !isActive) {
                                        e.preventDefault();
                                        if (!dragged.current) go(i);
                                    }
                                }}
                                initial={false}
                                animate={{
                                    x: `${off * 64}%`,
                                    scale: isActive ? 1 : dist === 1 ? 0.74 : 0.56,
                                    rotateY: isActive ? 0 : off > 0 ? -18 : 18,
                                    opacity: dist > 2 ? 0 : isActive ? 1 : dist === 1 ? 0.7 : 0.3,
                                    zIndex: 10 - dist,
                                }}
                                transition={spring}
                                style={{ pointerEvents: dist > 2 ? 'none' : 'auto' }}
                            >
                                <img src={asset(d.src)} alt={d.title} loading="lazy" draggable={false} />
                            </motion.a>
                        );
                    })}
                </motion.div>

                <div className={styles.certFoot}>
                    <div className={styles.certCaption} aria-live="polite">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={reduce ? false : { opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                                transition={{ duration: 0.4, ease: EASE }}
                            >
                                <p className={styles.certTitle}>{current.title}</p>
                                <p className={styles.certIssuer}>{current.issuer}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <div className={styles.certNav}>
                        <div className={styles.dots}>
                            {DIPLOMAS.map((d, i) => (
                                <button
                                    key={d.src}
                                    type="button"
                                    className={`${styles.dot} ${styles.dotLight} ${i === active ? styles.dotOn : ''}`}
                                    aria-label={`Diploma ${i + 1}: ${d.title}`}
                                    aria-current={i === active}
                                    onClick={() => go(i)}
                                >
                                    <span />
                                </button>
                            ))}
                        </div>
                        <div className={styles.arrows}>
                            <button type="button" className={`${styles.arrow} ${styles.arrowLight}`} aria-label="Diploma anterior" onClick={() => go(active - 1)}>
                                <Arrow dir="left" color="#1b5e20" />
                            </button>
                            <button type="button" className={`${styles.arrow} ${styles.arrowGreen}`} aria-label="Diploma siguiente" onClick={() => go(active + 1)}>
                                <Arrow dir="right" color="#ffffff" />
                            </button>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
};

/* ---------- Preguntas frecuentes ---------- */
export const Faq: React.FC = () => {
    const reduce = useReducedMotion();
    const [open, setOpen] = useState<number>(0);
    return (
        <section id="faq" className={`${styles.sectionPad} ${styles.faqBg}`}>
            <div className={styles.container}>
                <div className={styles.center}>
                    <ZoomTitle className={styles.h2}>Preguntas frecuentes.</ZoomTitle>
                </div>
                <Reveal className={styles.faqList}>
                    {FAQS.map((f, n) => {
                        const isOpen = open === n;
                        return (
                            <div key={f.q} className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ''}`}>
                                <button type="button" className={styles.faqQ} aria-expanded={isOpen} aria-controls={`faq-${n}`} onClick={() => setOpen(isOpen ? -1 : n)}>
                                    <span>{f.q}</span>
                                    <span aria-hidden="true" className={styles.faqSign}>
                                        +
                                    </span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={`faq-${n}`}
                                            className={styles.faqA}
                                            initial={reduce ? false : { height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: EASE }}
                                        >
                                            <p>{f.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </Reveal>
            </div>
        </section>
    );
};

/* ---------- Cierre ---------- */
export const FinalCta: React.FC = () => (
    <section className={`${styles.sectionPad} ${styles.ctaBg}`}>
        <MorphShape className={styles.shape} style={{ left: -160, bottom: -120, width: 520, height: 520, background: 'var(--green)' }} />
        <ZoomTitle className={`${styles.ctaTitle}`}>
            El cambio comienza
            <br />
            con un pequeño paso.
        </ZoomTitle>
        <Reveal>
            <p className={styles.ctaSub}>¡Atrévete a darlo hoy!</p>
        </Reveal>
        <Reveal delay={0.1} className={styles.ctaBtns}>
            <a className={`${styles.btn} ${styles.btnCream}`} href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                Reserva tu cita
            </a>
            <a className={`${styles.btn} ${styles.btnGhost}`} href={CONTACT.phoneHref}>
                Móvil · {CONTACT.phone}
            </a>
        </Reveal>
        <p className={styles.ctaMail}>
            Email · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
    </section>
);

/* ---------- Pie con aviso legal ---------- */
export const Footer: React.FC = () => (
    <footer className={styles.footer}>
        <div className={styles.footerInner}>
            <div className={styles.footerTop}>
                <img src={asset('/images/logo.png')} alt="M José Hurtado · Coach Nutriemocional" style={{ height: 64, width: 'auto' }} />
                <p className={styles.footerMotto}>Tu bienestar es la mejor inversión que puedes hacer.</p>
            </div>
            <p>
                <b>Aviso Legal.</b> En cumplimiento de lo dispuesto en el Reglamento General de Protección de Datos 2016/679 del Parlamento Europeo y del Consejo de 27 de abril de 2016, le
                informamos de que los datos personales que puedan constar en este documento tienen como base jurídica la relación comercial mantenida entre las partes; que los mismos
                quedan incorporados a un fichero cuyo responsable es MARÍA JOSÉ HURTADO MOYANO; que serán utilizados con la finalidad de gestionar la relación comercial acordada, prestarle
                los servicios solicitados e informarle sobre nuestros productos y servicios; que se conservarán durante el plazo que se mantenga la relación comercial o finalizada esta
                subsista la posibilidad de iniciarse nuevas relaciones; que Ud. tiene derecho a presentar una reclamación ante la autoridad de control competente por el uso indebido o
                inadecuado de los mismos; y que Ud. tiene obligación de facilitar los datos que resulten necesarios para el desarrollo de la relación comercial interesada, pudiendo en caso
                de no aportarlos suponer la imposibilidad de llevarla a cabo.
            </p>
            <p>
                Ud. podrá ejercitar, respecto a los datos recabados en la forma prevista en el apartado anterior, los derechos reconocidos en la normativa indicada, y en particular los
                derechos de acceso, rectificación, cancelación y oposición, limitación del tratamiento y portabilidad, así como el de revocación del consentimiento para la cesión de sus
                datos. Los derechos referidos en el párrafo anterior podrán ser ejercitados mediante solicitud escrita y firmada, acompañando fotocopia de su DNI, dirigida al domicilio
                social de MARÍA JOSÉ HURTADO MOYANO. Los datos personales contenidos en este fichero serán tratados conforme a las exigencias legales, adaptándose las medidas de seguridad
                correspondientes para evitar su alteración, pérdida, tratamiento o acceso no autorizado. Se entenderá que los datos facilitados por Ud. son verdaderos, exactos y
                actualizados, siendo de su responsabilidad las consecuencias que pudiera ocasionar a terceros la aportación de datos falsos e inexactos.
            </p>
            <div className={styles.footerBottom}>
                <p>© {new Date().getFullYear()} María José Hurtado · Coach Nutricional y Emocional · Getafe, Madrid</p>
                <p>
                    {CONTACT.phone} · {CONTACT.email}
                </p>
            </div>
        </div>
    </footer>
);

/* ---------- Barra fija de reserva (móvil) ---------- */
export const MobileBar: React.FC = () => (
    <div className={styles.mobileBar}>
        <div>
            <p className={styles.mobileBarTitle}>Agenda abierta</p>
            <p className={styles.mobileBarText}>Sin ningún compromiso</p>
        </div>
        <a className={`${styles.btn} ${styles.btnGreen}`} style={{ fontSize: 15, padding: '0 20px' }} href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
            Reserva tu cita
        </a>
    </div>
);
