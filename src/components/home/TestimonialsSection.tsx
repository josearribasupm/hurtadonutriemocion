import React from 'react';
import styles from './TestimonialsSection.module.css';

const testimonials = [
    {
        name: "Raquel Rojas",
        feedback:
            "Los conozco desde hace mucho años, siempre atentos, sencillos y sobre todo muy profesionales. Deseo que todo os vaya muy bien, porque os lo merecéis. Un fuerte abrazo desde Cantabria.",
    },
    {
        name: "Paco Miñambres",
        feedback: "Este señor hace milagros!! Y sin pasar hambre, os lo recomiendo.",
    },
    {
        name: "Miguel Angel Luque",
        feedback:
            "Muy bien es una persona muy agradable y cercana, te trata con mucho respeto y te da la sensación de conocerle de toda la vida, yo estoy muy contento con él como persona y como profesional, además acompañan los resultados, poco a poco y sin agobios. UN 10.",
    },
];

const TestimonialsSection: React.FC = () => {
    return (
        <section className={styles.testimonials}>
            <h2 className={styles.title}>Testimonios</h2>
            <p className={styles.description}>
                Descubre por qué nuestros clientes me recomiendan. Sus opiniones hablan por sí solas. Únete a ellos y
                experimenta lo que te ofrezco para lograr tus objetivos.
            </p>
            <div className={styles.grid}>
                {testimonials.map((testimonial, index) => (
                    <div key={index} className={styles.card}>
                        <p>"{testimonial.feedback}"</p>
                        <h4>- {testimonial.name}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TestimonialsSection;