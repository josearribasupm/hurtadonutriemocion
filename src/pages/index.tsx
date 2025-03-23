import React from 'react';
import Image from 'next/image';

const Home: React.FC = () => {
// Obtén el basePath desde el archivo de configuración
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

    return (
        <div style={styles.container}>
            <div style={styles.imageWrapper}>
                <Image
                    src={`${basePath}/images/hurtado-nutriemocion.jpg`} // Incluye el basePath manualmente
                    alt="Página en construcción"
                    layout="fill" // Permite que la imagen se ajuste al contenedor
                    objectFit="contain" // Ajusta la imagen dentro del contenedor sin recortarla
                />
            </div>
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
    imageWrapper: {
        position: 'relative' as const,
        width: '50%', // Ajusta el tamaño de la imagen al 50% del ancho del contenedor
        height: 'auto', // Mantiene la proporción de la imagen
        maxWidth: '800px', // Tamaño máximo para pantallas grandes
        aspectRatio: '4 / 3', // Relación de aspecto opcional
    },
    text: {
        fontSize: '2rem',
        color: '#333',
        marginTop: '20px',
    },
};

export default Home;