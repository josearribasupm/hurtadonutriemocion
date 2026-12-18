import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import styles from './v2.module.css';
import { asset, CONTACT, NAV_LINKS } from './data';

const Nav: React.FC = () => {
    const [open, setOpen] = useState(false);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll();

    return (
        <nav className={styles.nav} aria-label="Principal">
            <div className={styles.navInner}>
                <a href="#inicio" aria-label="Hurtado NutriEmoción, inicio">
                    <img className={styles.logo} src={asset('/images/logo.png')} alt="M José Hurtado · Coach Nutriemocional" />
                </a>
                <div className={styles.navLinks}>
                    {NAV_LINKS.map((l) => (
                        <a key={l.href} href={l.href}>
                            {l.label}
                        </a>
                    ))}
                    <a className={`${styles.btn} ${styles.btnGreen} ${styles.navCta}`} href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                        Reserva tu cita
                    </a>
                </div>
                <button
                    type="button"
                    className={styles.menuBtn}
                    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                >
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1b5e20" strokeWidth="1.8" strokeLinecap="round">
                        {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
                    </svg>
                </button>
            </div>
            <motion.div className={styles.progress} style={{ scaleX: reduce ? 1 : scrollYProgress }} aria-hidden="true" />
            <AnimatePresence>
                {open && (
                    <motion.div
                        className={styles.mobileMenu}
                        initial={reduce ? false : { opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                    >
                        {NAV_LINKS.map((l) => (
                            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                                {l.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Nav;
