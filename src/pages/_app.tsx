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
                <meta name="author" content="María José Hurtado Moyano" />
                <meta name="robots" content="index, follow" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="google-site-verification" content="QgY7mOTFfFc3m5hK439vySYRznkBAyDvt3m12hY5EZc" />

                {/* Open Graph Meta Tags */}
                <meta property="og:title" content="hurtadonutriemocion.com - Coach Nutricional y Emocional" />
                <meta
                    property="og:description"
                    content="María José Hurtado Moyano: Coach Nutricional y Emocional - Getafe (Madrid)"
                />
                <meta property="og:image" content="/images/hurtadonutriemocion.png" />
                <meta property="og:url" content="https://hurtadonutriemocion.com" />
                <meta property="og:type" content="website" />

                {/* Twitter Cards Meta Tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="hurtadonutriemocion.com - Coach Nutricional y Emocional" />
                <meta
                    name="twitter:description"
                    content="María José Hurtado Moyano: Coach Nutricional y Emocional - Getafe (Madrid)"
                />
                <meta name="twitter:image" content="/images/hurtadonutriemocion.png" />

                {/* Favicon */}
                <link rel="icon" href="/favicon.ico" />
                
                {/* Manifest */}
                <link rel="manifest" href="/manifest.json" />
            </Head>
            <Component {...pageProps} />
            <CookieBanner />
        </>
    );
};

export default App;