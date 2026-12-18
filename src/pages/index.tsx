import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import styles from '../components/v2/v2.module.css';
import Nav from '../components/v2/Nav';
import Hero from '../components/v2/Hero';
import { About, Certificates, Faq, FinalCta, Footer, Highlights, Method, MobileBar, Tips } from '../components/v2/Sections';

/**
 * Home · rediseño 2027.
 * Portada A (círculo verde) por defecto; la B (foto a pantalla completa) con ?portada=b.
 */
const Home: React.FC = () => {
    const [variant, setVariant] = useState<'a' | 'b'>('a');

    useEffect(() => {
        const v = new URLSearchParams(window.location.search).get('portada');
        if (v === 'b') setVariant('b');
    }, []);

    return (
        <>
            <Head>
                <meta name="theme-color" content="#1b5e20" />
            </Head>
            <div className={styles.root}>
                <Nav />
                <main>
                    <Hero key={variant} variant={variant} />
                    <Highlights />
                    <About />
                    <Method />
                    <Tips />
                    <Certificates />
                    <Faq />
                    <FinalCta />
                </main>
                <Footer />
                <MobileBar />
            </div>
        </>
    );
};

export default Home;
