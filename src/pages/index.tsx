import React from 'react';
import Layout from '../components/common/Layout';
import Hero from '../components/home/Hero';
import ServicesSection from '../components/home/ServicesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ContactSection from '../components/home/ContactSection';
import AgendaSection from '../components/home/AgendaSection';
import LegalNoticeSection from '../components/home/LegalNoticeSection';
import CertificatesSection from '../components/home/CertificatesSection';
import FAQSection from '../components/home/FAQSection';
import TipsSection from '../components/home/TipsSection'; // Importa el nuevo componente

const Home: React.FC = () => {
    return (
        <Layout>
            <Hero />
            <AgendaSection />
            <ServicesSection />
            <ContactSection />
            <TipsSection />
            <CertificatesSection useAltBackground={true} />
            <FAQSection />
            <LegalNoticeSection />
        </Layout>
    );
};

export default Home;