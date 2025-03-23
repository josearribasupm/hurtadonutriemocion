import React from 'react';
import styles from './AgendaSection.module.css';

const AgendaSection: React.FC = () => {
    return (
        <div className={styles.container}>
            <p><strong>AGENDA ABIERTA</strong></p>
            <h1>María José Hurtado</h1>
            <div className={styles.divider}></div>
            <h2>Coach Nutricional y Emocional</h2>
            <a href="#" className={styles.infoLink}>más información</a>
            <p className={styles.quote}>
                "Te ayudaré a conseguir tu meta. Contacta conmigo sin ningún compromiso para obtener más información."
            </p>
        </div>
    );
};

export default AgendaSection;