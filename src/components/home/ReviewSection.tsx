import React, { useState, useEffect } from 'react';
import styles from './ReviewSection.module.css';

const ReviewSection: React.FC = () => {
    const [isClosed, setIsClosed] = useState(false); // Controla si el módulo está cerrado
    const [isVisible, setIsVisible] = useState(false); // Controla si el módulo es visible después del scroll

    useEffect(() => {
        setIsVisible(window.innerWidth >= 768); // Inicializa la visibilidad según el tamaño de la ventana
        // Verifica si el módulo fue cerrado previamente usando localStorage
        const reviewClosed = localStorage.getItem('reviewClosed');
        if (reviewClosed === 'true') {
            setIsClosed(true);
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.innerWidth >= 768 || window.scrollY > 100) { // Muestra el módulo después de 100px de scroll
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll); // Limpia el evento al desmontar el componente
        };
    }, []);

    const handleClose = () => {
        setIsClosed(true); // Oculta el módulo
        localStorage.setItem('reviewClosed', 'true'); // Guarda el estado en localStorage
    };

    if (isClosed || !isVisible) return null; // No renderiza el módulo si está cerrado o no se ha hecho scroll

    return (
        <section className={styles.review}>
            <button className={styles.closeButton} onClick={handleClose}>
                ✖
            </button>
            <p className={styles.message}>
                ¿Estás contento con los resultados? <br />
                ¡Cuéntanos tu experiencia en <a href="https://g.page/r/CX4-yrDXL_VYEBE/review" target="_blank" rel="noopener noreferrer">Google</a>!
            </p>
        </section>
    );
};

export default ReviewSection;