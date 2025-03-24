import React from 'react';
import styles from './ServicesSection.module.css';

const ServicesSection: React.FC = () => {
    return (
        <section className={styles.services}>
            <div className={styles.content}>
                <h2 className={styles.title}>¿Cómo lo conseguiremos?</h2>
                <p className={styles.subtitle}>
                    Trabajaremos juntos para alcanzar tus objetivos de manera personalizada y efectiva.
                </p>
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
                    <div className={styles.card}>
                        <h3>Precios Accesibles</h3>
                        <p>
                            Ofrezco tarifas competitivas para que cuidar de tu salud y bienestar esté al alcance de todos. 
                            ¡Invertir en ti nunca fue tan fácil!
                        </p>
                    </div>
                </div>
            </div>
            <div className={styles.wave}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                >
                    <path
                        fill="#ffffff"
                        fillOpacity="1"
                        d="M0,224L48,213.3C96,203,192,181,288,154.7C384,128,480,96,576,112C672,128,768,192,864,213.3C960,235,1056,213,1152,186.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    ></path>
                </svg>
            </div>
        </section>
    );
};

export default ServicesSection;