import React, { useState, useEffect } from 'react';
import styles from './ReviewSection.module.css';

const ReviewSection: React.FC = () => {
    const [isClosed, setIsClosed] = useState(false); // Controla si el módulo está cerrado

    useEffect(() => {
        // Verifica si el módulo fue cerrado previamente usando localStorage
        const reviewClosed = localStorage.getItem('reviewClosed');
        if (reviewClosed === 'true') {
            setIsClosed(true);
        }
    }, []);

    const handleClose = () => {
        setIsClosed(true); // Oculta el módulo
        localStorage.setItem('reviewClosed', 'true'); // Guarda el estado en localStorage
    };

    if (isClosed) return null; // No renderiza el módulo si está cerrado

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