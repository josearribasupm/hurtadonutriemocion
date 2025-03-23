import React from 'react';
import styles from './TestimonialsSection.module.css';

const testimonials = [
    {
        name: "John Doe",
        feedback: "The nutritional coaching has transformed my life! I feel healthier and more energetic.",
    },
    {
        name: "Jane Smith",
        feedback: "I learned so much about nutrition and how to maintain a balanced diet. Highly recommend!",
    },
    {
        name: "Alice Johnson",
        feedback: "The personalized coaching plan was exactly what I needed to reach my goals.",
    },
];

const TestimonialsSection: React.FC = () => {
    return (
        <section className={styles.testimonials}>
            <h2 className={styles.title}>Testimonios</h2>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <p>"Gracias a Hurtado NutriEmoción, he mejorado mi salud y mi bienestar emocional."</p>
                    <h4>- Cliente Satisfecho</h4>
                </div>
                <div className={styles.card}>
                    <p>"Un servicio excepcional y un equipo muy profesional."</p>
                    <h4>- Cliente Feliz</h4>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;