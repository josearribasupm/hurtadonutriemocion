import React from 'react';
import styles from './ContactSection.module.css';

const ContactSection: React.FC = () => {
    return (
        <section className={styles.contact}>
            <div className={styles.container}>
                <h2 className={styles.title}>Contáctanos</h2>
                <p className={styles.description}>
                    ¿Tienes preguntas? ¡Estamos aquí para ayudarte! Escríbenos y nos pondremos en contacto contigo lo antes posible.
                </p>
                <a href="mailto:info@hurtadonutriemocion.com" className={styles.email}>
                    info@hurtadonutriemocion.com
                </a>
            </div>
        </section>
    );
};

export default ContactSection;