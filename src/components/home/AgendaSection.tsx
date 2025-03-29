import React from 'react';
import { FaPhoneAlt, FaLink } from 'react-icons/fa'; // Importa los iconos
import styles from './AgendaSection.module.css';

const AgendaSection: React.FC = () => {
    return (
        <div className={styles.container}>
            <span className={styles.tag}>Agenda Abierta</span> {/* Nueva etiqueta */}
            <h1>María Jose Hurtado</h1>
            <a href="#certificates" className={styles.link}>
                <h2>
                    Coach Nutricional y Emocional <FaLink className={styles.linkIcon} />
                </h2>
            </a>
            {/* Teléfono */}
            <p className={styles.phone}>
                <FaPhoneAlt className={styles.icon} /> {/* Icono de teléfono */}
                <a href="tel:+34649560080">649 560 080</a>
            </p>
            <div className={styles.divider}></div>
            <p className={styles.quote}>
                "Te ayudaré a conseguir tu meta. Contacta conmigo sin ningún compromiso para obtener más información."
            </p>
        </div>
    );
};

export default AgendaSection;