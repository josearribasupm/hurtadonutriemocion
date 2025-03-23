import React from 'react';
import Image from 'next/image';

const Home: React.FC = () => {
    return (
        <div style={styles.container}>
            <Image
                src="/images/hurtado-nutriemocion.jpg" // Ruta relativa a la carpeta `public`
                alt="Página en construcción"
                width={800} // Ancho de la imagen
                height={600} // Alto de la imagen
                style={styles.image}
            />
            <h1 style={styles.text}>Página en construcción</h1>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#f4f4f4',
        textAlign: 'center' as const,
    },
    image: {
        marginBottom: '20px',
    },
    text: {
        fontSize: '2rem',
        color: '#333',
    },
};

export default Home;