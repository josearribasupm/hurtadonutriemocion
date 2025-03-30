import React, { useState, useEffect } from 'react';
import styles from './TipsSection.module.css';

const TipsSection: React.FC = () => {
    const tips = [
        'El cambio comienza con un pequeño paso. ¡Atrévete a darlo hoy!',
        'Tu bienestar es la mejor inversión que puedes hacer.',
        'No se trata de ser perfecto, sino de ser constante.',
        'Cada día es una nueva oportunidad para mejorar.',
        'Cuidar de ti mismo no es un lujo, es una necesidad.',
        'La clave del éxito está en los hábitos que construyes.',
    ];

    const [currentTipIndex, setCurrentTipIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true); // Controla la visibilidad del texto
    const [isClosed, setIsClosed] = useState(false); // Controla si el módulo está cerrado

    useEffect(() => {
        // Verifica si el módulo fue cerrado previamente usando localStorage
        const tipsClosed = localStorage.getItem('tipsClosed');
        if (tipsClosed === 'true') {
            setIsClosed(true);
        }
    }, []);

    useEffect(() => {
        if (!isClosed) {
            const interval = setInterval(() => {
                setIsVisible(false); // Oculta el texto
                setTimeout(() => {
                    setCurrentTipIndex((prevIndex) => (prevIndex + 1) % tips.length); // Cambia la frase
                    setIsVisible(true); // Muestra el texto
                }, 1200); // Espera 1.2 segundos antes de mostrar la nueva frase
            }, 5000); // Cambia cada 5 segundos

            return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
        }
    }, [tips.length, isClosed]);

    const handleClose = () => {
        setIsClosed(true); // Oculta el módulo
        localStorage.setItem('tipsClosed', 'true'); // Guarda el estado en localStorage
    };

    if (isClosed) return null; // No renderiza el módulo si está cerrado

    return (
        <section className={styles.tips}>
            <button className={styles.closeButton} onClick={handleClose}>
                ✖
            </button>
            <div className={styles.tipContainer}>
                <p className={`${styles.tip} ${!isVisible ? styles.hidden : ''}`}>
                    {tips[currentTipIndex]}
                </p>
            </div>
        </section>
    );
};

export default TipsSection;