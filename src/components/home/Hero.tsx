import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1>Mejora tu bienestar de forma sencilla</h1>
                <p>Alcanza tu equilibrio físico y emocional con un enfoque práctico y accesible.</p>
                <a
                    href="https://wa.me/34649560080?text=Hola%20María%20José,%20me%20gustaría%20pedir%20una%20cita."
                    className={styles.cta}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Reserva tu cita
                </a>
            </div>
            <div className={styles.wave}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                >
                    <path
                        fill="#ffffff" /* Fondo blanco para la siguiente sección */
                        fillOpacity="1"
                        d="M0,224L48,213.3C96,203,192,181,288,154.7C384,128,480,96,576,112C672,128,768,192,864,213.3C960,235,1056,213,1152,186.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    ></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;