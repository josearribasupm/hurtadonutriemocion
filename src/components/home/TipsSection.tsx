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

    useEffect(() => {
        const interval = setInterval(() => {
            setIsVisible(false); // Oculta el texto
            setTimeout(() => {
                setCurrentTipIndex((prevIndex) => (prevIndex + 1) % tips.length); // Cambia la frase
                setIsVisible(true); // Muestra el texto
            }, 1200); // Espera 0.5 segundos antes de mostrar la nueva frase
        }, 5000); // Cambia cada 5 segundos

        return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
    }, [tips.length]);

    return (
        <section className={styles.tips}>
            <div className={styles.tipContainer}>
                <p className={`${styles.tip} ${!isVisible ? styles.hidden : ''}`}>
                    {tips[currentTipIndex]}
                </p>
            </div>
        </section>
    );
};

export default TipsSection;