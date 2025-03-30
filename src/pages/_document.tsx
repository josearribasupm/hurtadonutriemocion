import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="es">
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
                {/* Google Tag Manager */}
                <script async src="https://www.googletagmanager.com/gtag/js?id=G-5ZX447WN6Y"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', 'G-5ZX447WN6Y');
                        `,
                    }}
                />
                {/* Fin de Google Tag Manager */}
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}