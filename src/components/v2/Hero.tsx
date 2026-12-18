import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform, MotionValue } from 'motion/react';
import styles from './v2.module.css';
import { asset, CONTACT } from './data';
import { EASE, useIsNarrow, useTrackProgress } from './Motion';

type Variant = 'a' | 'b';

const intro = (delay: number) => ({
    initial: { opacity: 0, y: 48 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay },
});

/** Texto de la portada: titular, entradilla y botones (con animación de entrada). */
const HeroText: React.FC<{ animated: boolean }> = ({ animated }) => {
    const m = (d: number) => (animated ? intro(d) : {});
    return (
        <>
            <motion.p className={styles.badge} {...m(0)}>
                AGENDA ABIERTA
            </motion.p>
            <h1 className={styles.h1}>
                <motion.span {...m(0.12)}>Mejora tu bienestar.</motion.span>
                <motion.span className={styles.h1Soft} {...m(0.26)}>
                    De forma sencilla.
                </motion.span>
            </h1>
            <motion.p className={styles.heroLead} {...m(0.4)}>
                Alcanza tu equilibrio físico y emocional con un enfoque práctico y accesible.
            </motion.p>
            <motion.div className={styles.heroCtas} {...m(0.54)}>
                <a className={`${styles.btn} ${styles.btnDark}`} href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                    Reserva tu cita
                </a>
                <a className={styles.link} href="#conoceme">
                    Conóceme ›
                </a>
            </motion.div>
        </>
    );
};

/** Formas orgánicas del fondo. Con scroll, giran y crecen. */
const Blobs: React.FC<{ p?: MotionValue<number>; end?: number }> = ({ p, end = 1 }) => {
    const still = useMotionValue(0);
    const src = p ?? still;
    const x1 = useTransform(src, [0, end], [0, -260]);
    const y1 = useTransform(src, [0, end], [0, 260]);
    const r1 = useTransform(src, [0, end], [0, 180]);
    const s1 = useTransform(src, [0, end], [1, 1.9]);
    const x2 = useTransform(src, [0, end], [0, 300]);
    const y2 = useTransform(src, [0, end], [0, -240]);
    const r2 = useTransform(src, [0, end], [0, -140]);
    const s2 = useTransform(src, [0, end], [1, 2.2]);
    return (
        <>
            <motion.div aria-hidden="true" className={styles.blob} style={{ top: -160, right: -120, width: 560, height: 560, ...(p ? { x: x1, y: y1, rotate: r1, scale: s1 } : {}) }}>
                <div className={styles.blobInner} style={{ background: 'rgba(255,255,255,0.45)' }} />
            </motion.div>
            <motion.div aria-hidden="true" className={styles.blob} style={{ bottom: -200, left: -160, width: 480, height: 480, ...(p ? { x: x2, y: y2, rotate: r2, scale: s2 } : {}) }}>
                <div className={`${styles.blobInner} ${styles.blobInner2}`} style={{ background: 'rgba(46,125,50,0.14)' }} />
            </motion.div>
        </>
    );
};

const PortraitPhoto: React.FC<{ animated: boolean }> = ({ animated }) => (
    <motion.img
        src={asset('/images/maria-jose-hurtado-intro.webp')}
        alt="María José Hurtado, coach nutricional y emocional"
        width={354}
        height={704}
        {...(animated ? { initial: { opacity: 0, scale: 1.2 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1.6, ease: EASE } } : {})}
    />
);

/** Pantalla verde final con «Nutrición. Emoción.» que se abre en círculo. */
const GreenReveal: React.FC<{ p: MotionValue<number>; from: number; to: number; at: string }> = ({ p, from, to, at }) => {
    const clipPath = useTransform(p, [from, to], [`circle(0% at ${at})`, `circle(150% at ${at})`]);
    const textOpacity = useTransform(p, [to - 0.1, to + 0.18], [0, 1]);
    const textScale = useTransform(p, [to - 0.1, to + 0.18], [0.6, 1]);
    return (
        <motion.div className={styles.reveal} style={{ clipPath }} aria-hidden="true">
            <motion.div style={{ opacity: textOpacity, scale: textScale }}>
                <p className={`${styles.revealTitle} display`}>
                    Nutrición.
                    <br />
                    <span>Emoción.</span>
                </p>
                <p className={styles.revealSub}>Coach Nutricional y Emocional · María José Hurtado</p>
            </motion.div>
        </motion.div>
    );
};

/** Opción A: el titular se aleja, la foto hace zoom y un círculo verde cubre la pantalla. */
const HeroA: React.FC = () => {
    const ref = useRef<HTMLElement>(null);
    const narrow = useIsNarrow();
    const p = useTrackProgress(ref);
    const textOpacity = useTransform(p, [0, 0.4], [1, 0]);
    const textScale = useTransform(p, [0, 0.4], [1, 0.82]);
    const textY = useTransform(p, [0, 0.4], [0, -80]);
    const photoScale = useTransform(p, [0, 0.55], [1, 1.3]);
    const photoY = useTransform(p, [0, 0.55], [0, -30]);
    return (
        <section id="inicio" ref={ref} className={`${styles.heroTrack} ${styles.heroTrackA}`}>
            <div className={styles.heroStick}>
                <Blobs p={p} />
                <div className={styles.heroInner}>
                    <motion.div className={styles.heroText} style={{ opacity: textOpacity, scale: textScale, y: textY }}>
                        <HeroText animated />
                    </motion.div>
                    <motion.div className={styles.heroPhoto} style={{ scale: photoScale, y: photoY }}>
                        <PortraitPhoto animated />
                    </motion.div>
                </div>
                <GreenReveal p={p} from={0.25} to={0.7} at={narrow ? '50% 85%' : '74% 72%'} />
            </div>
        </section>
    );
};

/** Opción B: la foto crece desde una ventana hasta ocupar la pantalla y luego entra el verde. */
const HeroB: React.FC = () => {
    const ref = useRef<HTMLElement>(null);
    const narrow = useIsNarrow();
    const p = useTrackProgress(ref);
    const textOpacity = useTransform(p, [0, 0.22], [1, 0]);
    const textScale = useTransform(p, [0, 0.22], [1, 0.82]);
    const textY = useTransform(p, [0, 0.22], [0, -80]);
    const windowStart = narrow ? 'inset(52% 22% 0% 22% round 24px)' : 'inset(16% 10% 0% 64% round 28px)';
    const clipPath = useTransform(p, [0, 0.38], [windowStart, 'inset(0% 0% 0% 0% round 0px)']);
    const imgScale = useTransform(p, [0, 0.45], [1.35, 1]);
    const nameOpacity = useTransform(p, [0.3, 0.46], [0, 1]);
    const nameY = useTransform(p, [0.3, 0.46], [60, 0]);
    return (
        <section id="inicio" ref={ref} className={`${styles.heroTrack} ${styles.heroTrackB}`}>
            <div className={styles.heroStick}>
                <Blobs p={p} end={0.4} />
                <div className={styles.heroInner}>
                    <motion.div className={styles.heroText} style={{ opacity: textOpacity, scale: textScale, y: textY }}>
                        <HeroText animated />
                    </motion.div>
                </div>
                <motion.div className={styles.fullPhoto} style={{ clipPath }}>
                    <motion.img
                        src={asset('/images/maria-jose-hurtado-moyano.jpg')}
                        alt="María José Hurtado en consulta"
                        style={{ scale: imgScale }}
                    />
                    <div className={styles.fullShade} />
                    <motion.div className={styles.fullText} style={{ opacity: nameOpacity, y: nameY }}>
                        <p className={styles.eyebrow}>Coach Nutricional y Emocional</p>
                        <p className={`${styles.fullTitle} display`}>
                            Hola, soy
                            <br />
                            María José.
                        </p>
                    </motion.div>
                </motion.div>
                <GreenReveal p={p} from={0.56} to={0.8} at={narrow ? '50% 60%' : '74% 72%'} />
            </div>
        </section>
    );
};

/** Versión sin movimiento (preferencia «reducir movimiento»). */
const HeroStatic: React.FC = () => (
    <section id="inicio" className={styles.heroTrack}>
        <div className={styles.heroStatic}>
            <Blobs />
            <div className={styles.heroInner}>
                <div className={styles.heroText}>
                    <HeroText animated={false} />
                </div>
                <div className={styles.heroPhoto}>
                    <PortraitPhoto animated={false} />
                </div>
            </div>
        </div>
    </section>
);

const Hero: React.FC<{ variant: Variant }> = ({ variant }) => {
    const reduce = useReducedMotion();
    // En móvil y tablet vertical, Safari/iOS desincroniza el progreso de scroll del
    // hero fijo (la barra de direcciones cambia la altura del viewport) y rompe la
    // animación. Se evita mostrando la portada estática, igual que con «reducir
    // movimiento». 1024px cubre también el iPad en vertical.
    const narrow = useIsNarrow(1024);
    if (reduce || narrow) return <HeroStatic />;
    return variant === 'b' ? <HeroB /> : <HeroA />;
};

export default Hero;
