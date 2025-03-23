import React from 'react';
import Layout from '../components/common/Layout';
import Hero from '../components/home/Hero';
import ServicesSection from '../components/home/ServicesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ContactSection from '../components/home/ContactSection';
import AgendaSection from '../components/home/AgendaSection'; // Importa el nuevo componente

const Home: React.FC = () => {
    return (
        <Layout>
            <Hero />
            <AgendaSection />
            <ServicesSection />
            <ContactSection />
            <TestimonialsSection />
        </Layout>
    );
};

export default Home;