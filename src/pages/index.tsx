import React from 'react';
import Layout from '../components/common/Layout';
import Hero from '../components/home/Hero';
import ServicesSection from '../components/home/ServicesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ContactSection from '../components/home/ContactSection';

const Home: React.FC = () => {
    return (
        <Layout>
            <Hero />
            <ServicesSection />
            <TestimonialsSection />
            <ContactSection />
        </Layout>
    );
};

export default Home;