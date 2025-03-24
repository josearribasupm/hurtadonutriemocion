import React from 'react';
import styles from './AgendaSection.module.css';

const AgendaSection: React.FC = () => {
    return (
        <div className={styles.container}>
            <span className={styles.tag}>Agenda Abierta</span> {/* Nueva etiqueta */}
            <h1>María Jose Hurtado</h1>
            <h2>Coach Nutricional y Emocional</h2>
            <div className={styles.divider}></div>
            <p className={styles.quote}>
                "Te ayudaré a conseguir tu meta. Contacta conmigo sin ningún compromiso para obtener más información."
            </p>
            <a href="#certificates" className={styles.infoLink}>
                Más información
            </a>
        </div>
    );
};

export default AgendaSection;