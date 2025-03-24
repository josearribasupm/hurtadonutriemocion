import React from 'react';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa'; // Importamos los íconos
import styles from './ContactSection.module.css';

const ContactSection: React.FC = () => {
    return (
        <section className={styles.contact}>
            <div className={styles.container}>
                <h2 className={styles.title}>Contáctanos</h2>
                <div className={styles.grid}>
                    <div className={styles.card}>
                        <FaPhoneAlt className={styles.icon} /> {/* Ícono de teléfono */}
                        <h3>Móvil</h3>
                        <p>649 560 080</p>
                    </div>
                    <div className={styles.card}>
                        <FaEnvelope className={styles.icon} /> {/* Ícono de email */}
                        <h3>Email</h3>
                        <p>hurtado.nutriemocion@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className={styles.triangleDivider}></div>
        </section>
    );
};

export default ContactSection;