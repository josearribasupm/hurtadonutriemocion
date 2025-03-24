import React, { useState, useEffect } from 'react';
import styles from './CookieBanner.module.css';

const CookieBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Verifica si el usuario ya aceptó las cookies
        const cookiesAccepted = localStorage.getItem('cookiesAccepted');
        if (!cookiesAccepted) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        // Guarda la aceptación en localStorage y oculta el banner
        localStorage.setItem('cookiesAccepted', 'true');
        setIsVisible(false);
    };

    if (!isVisible) {
        return null; // No renderiza el banner si ya se aceptaron las cookies
    }

    return (
        <div className={styles.cookieBanner}>
            <p>
                Este sitio web utiliza cookies para garantizar que obtengas la mejor experiencia.
            </p>
            <button onClick={handleAccept} className={styles.button}>
                Aceptar
            </button>
        </div>
    );
};

export default CookieBanner;