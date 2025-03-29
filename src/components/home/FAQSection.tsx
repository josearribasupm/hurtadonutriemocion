import React, { useState } from 'react';
import styles from './FAQSection.module.css';

const FAQSection: React.FC = () => {
    const faqs = [
        {
            question: '¿Cómo funcionan las sesiones?',
            answer: 'Las sesiones se realizan por videollamada o llamada telefónica, adaptándonos a tu horario.',
        },
        {
            question: '¿Qué incluye el seguimiento personalizado?',
            answer: 'Incluye revisiones quincenales, ajustes en el plan y resolución de dudas.',
        },
        {
            question: '¿Qué pasa si no puedo asistir a una sesión programada?',
            answer: 'Si no puedes asistir, avísame con tiempo y buscaremos un nuevo horario que se ajuste a tus necesidades.',
        },
        {
            question: '¿Qué tipo de soporte recibiré entre sesiones?',
            answer: 'Tendrás acceso a soporte por correo electrónico o WhatsApp para resolver dudas rápidas o recibir motivación adicional.',
        },
        {
            question: '¿Es necesario tener experiencia previa en nutrición o bienestar?',
            answer: 'No, mis servicios están diseñados para personas de todos los niveles, desde principiantes hasta aquellos con experiencia previa.',
        },
        {
            question: '¿Los planes incluyen recetas personalizadas?',
            answer: 'Sí, los planes incluyen menús y recetas adaptados a tus gustos, necesidades y objetivos.',
        },
        {
            question: '¿Es necesario comprar alimentos especiales?',
            answer: 'No, los menús están diseñados con alimentos fáciles de conseguir y preparar.',
        },
    ];

    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className={styles.faq}>
            <h2 className={styles.title}>Preguntas Frecuentes</h2>
            <div className={styles.list}>
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className={`${styles.item} ${activeIndex === index ? styles.active : ''}`}
                        onClick={() => toggleFAQ(index)}
                    >
                        <div className={styles.question}>
                            <h3>{faq.question}</h3>
                            <span className={styles.icon}>{activeIndex === index ? '-' : '+'}</span>
                        </div>
                        <div
                            className={styles.answer}
                            style={{ maxHeight: activeIndex === index ? '200px' : '0' }}
                        >
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQSection;