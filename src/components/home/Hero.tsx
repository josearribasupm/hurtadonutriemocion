import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1>Bienvenido a Hurtado NutriEmoción.com</h1>
                <p>Nutrición y emociones para una vida saludable.</p>
                <a href="#services" className={styles.cta}>
                    Descubre nuestros servicios
                </a>
            </div>
        </section>
    );
};

export default Hero;