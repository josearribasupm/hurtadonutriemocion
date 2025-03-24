import React from 'react';
import Head from 'next/head';
import '../styles/globals.css';
import CookieBanner from '../components/common/CookieBanner';

const App = ({ Component, pageProps }: any) => {
    return (
        <>
            <Head>
                <title>hurtadonutriemocion.com - María José Hurtado - Coach Nutricional y Emocional | Getafe | Madrid</title>
                <meta
                    name="keywords"
                    content="Dietética,Nutrición,Alimentación,Coach,Emocional,Nutriemocional,Getafe,Madrid"
                />
                <meta
                    name="description"
                    content="María José Hurtado Moyano: Coach Nutricional y Emocional - Getafe (Madrid)"
                />
            </Head>
            <Component {...pageProps} />
            <CookieBanner />
        </>
    );
};

export default App;