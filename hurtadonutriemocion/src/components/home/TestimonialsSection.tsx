import React from 'react';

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
        <section>
            <h2>What Our Clients Say</h2>
            <div>
                {testimonials.map((testimonial, index) => (
                    <div key={index}>
                        <p>&quot;{testimonial.feedback}&quot;</p>
                        <p>- {testimonial.name}</p>
                    </div>
                ))}
                <p>'This nutrition program changed my life'</p>
            </div>
        </section>
    );
};

export default TestimonialsSection;