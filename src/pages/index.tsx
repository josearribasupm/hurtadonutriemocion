import React from 'react';

const Home: React.FC = () => {
    return (
        <div style={styles.container}>
            <img src="/images/hurtado.jpg" alt="Página en construcción" style={styles.image} />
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
        maxWidth: '80%',
        height: 'auto',
        marginBottom: '20px',
    },
    text: {
        fontSize: '2rem',
        color: '#333',
    },
};

export default Home;