import React from 'react';
import styles from './ServicesSection.module.css';

const ServicesSection: React.FC = () => {
    return (
        <section className={styles.services}>
            <h2 className={styles.title}>Nuestros Servicios</h2>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <h3>Asesoramiento Nutricional</h3>
                    <p>Planes personalizados para mejorar tu salud y bienestar.</p>
                </div>
                <div className={styles.card}>
                    <h3>Gestión Emocional</h3>
                    <p>Aprende a manejar tus emociones para una vida equilibrada.</p>
                </div>
                <div className={styles.card}>
                    <h3>Planes Personalizados</h3>
                    <p>Soluciones adaptadas a tus necesidades específicas.</p>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;