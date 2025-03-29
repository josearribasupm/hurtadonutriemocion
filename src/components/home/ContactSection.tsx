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
                        <a href="tel:+34649560080" className={styles.link}>
                            649 560 080
                        </a>
                    </div>
                    <div className={styles.card}>
                        <FaEnvelope className={styles.icon} /> {/* Ícono de email */}
                        <h3>Email</h3>
                        <a href="mailto:hurtado.nutriemocion@gmail.com" className={styles.link}>
                            hurtado.nutriemocion@gmail.com
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;