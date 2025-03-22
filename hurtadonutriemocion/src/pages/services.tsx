import React from 'react';
import Layout from '../components/common/Layout';
import ServicesSection from '../components/home/ServicesSection';

const Services: React.FC = () => {
    return (
        <Layout>
            <h1>Our Services</h1>
            <ServicesSection />
        </Layout>
    );
};

export default Services;