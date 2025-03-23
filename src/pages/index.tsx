import React from 'react';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

const Home: React.FC = () => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

    return (
        <div className={styles.container}>
            <div className={styles.imageWrapper}>
                <Image
                    src={`${basePath}/images/hurtado-nutriemocion.jpg`} // Incluye el basePath manualmente
                    alt="Página en construcción"
                    layout="fill"
                    objectFit="contain"
                />
            </div>
        </div>
    );
};

export default Home;