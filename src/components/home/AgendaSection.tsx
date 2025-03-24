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
            <div className={styles.wave}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                >
                    <path
                        fill="#ffffff" /* Cambia el color según el fondo del siguiente módulo */
                        fillOpacity="1"
                        d="M0,224L48,213.3C96,203,192,181,288,154.7C384,128,480,96,576,112C672,128,768,192,864,213.3C960,235,1056,213,1152,186.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    ></path>
                </svg>
            </div>
        </div>
    );
};

export default AgendaSection;