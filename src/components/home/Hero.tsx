import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1>¿Quieres cuidarte y no sabes por dónde empezar?</h1>
                <p>Juntos encontraremos la solución, sin moverte de casa.</p>
                <a
                    href="https://api.whatsapp.com/send/?phone=34649560080&text&type=phone_number&app_absent=0"
                    className={styles.cta}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Reserva tu cita
                </a>
            </div>
        </section>
    );
};

export default Hero;