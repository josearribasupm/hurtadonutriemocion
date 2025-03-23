import React from 'react';
import styles from './ServicesSection.module.css';

const ServicesSection: React.FC = () => {
    return (
        <section className={styles.services}>
            <h2 className={styles.title}>¿Cómo lo conseguiremos?</h2>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <h3>Seguimiento Personalizado</h3>
                    <p>Estaremos en contacto cada 2 semanas para evaluar tu progreso.</p>
                </div>
                <div className={styles.card}>
                    <h3>Flexibilidad Horaria</h3>
                    <p>
                        Nos reuniremos de forma sencilla mediante llamada o videollamada, adaptándonos a tu horario.
                    </p>
                </div>
                <div className={styles.card}>
                    <h3>Adaptación a tus Necesidades</h3>
                    <p>Me adaptaré a tus necesidades para garantizar tu comodidad y éxito.</p>
                </div>
                <div className={styles.card}>
                    <h3>Menús Sencillos</h3>
                    <p>Te proporcionaré menús con alimentos fáciles de conseguir y preparar.</p>
                </div>
                <div className={styles.card}>
                    <h3>Un Día Libre</h3>
                    <p>Disfruta de un día libre a la semana sin preocuparte por romper el proceso.</p>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;