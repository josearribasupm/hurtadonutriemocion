import React from 'react';
import Image from 'next/image';
import styles from './Header.module.css';

const Header: React.FC = () => {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Image
                    src="/images/logo.png" // Cambia esta ruta al logotipo que tengas en la carpeta `public/images`
                    alt="hurtadonutriemocion.com"
                    layout="responsive" // Ajusta la imagen proporcionalmente
                    width={260} // Relación de aspecto (puedes ajustar según el diseño)
                    height={121}
                />
            </div>
        </header>
    );
};

export default Header;