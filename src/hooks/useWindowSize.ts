import { useState, useEffect } from 'react';

type WindowSize = {
    width: number;
    height: number;
};

const useWindowSize = (): WindowSize => {
    const [windowSize, setWindowSize] = useState<WindowSize>({
        width: 0, // Valor inicial predeterminado
        height: 0, // Valor inicial predeterminado
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        // Configurar el listener de resize
        window.addEventListener('resize', handleResize);

        // Llamar a handleResize para establecer el tamaño inicial
        handleResize();

        // Limpiar el listener al desmontar el componente
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowSize;
};

export default useWindowSize;