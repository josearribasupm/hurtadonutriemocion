import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './CertificatesSection.module.css';
import { Navigation, Pagination } from 'swiper/modules';

interface CertificatesSectionProps {
    useAltBackground?: boolean; // Prop para alternar el fondo
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({ useAltBackground }) => {
    const certificates = [
        '/files/DIPLOMAS_page-0001.jpg',
        '/files/DIPLOMAS_page-0002.jpg',
        '/files/DIPLOMAS_page-0003.jpg',
        '/files/DIPLOMAS_page-0004.jpg',
        '/files/DIPLOMAS_page-0005.jpg',
        '/files/DIPLOMAS_page-0006.jpg',
        '/files/DIPLOMAS_page-0007.jpg',
    ];

    return (
        <section
            id="certificates"
            className={useAltBackground ? styles.certificatesAlt : styles.certificates}
        >
            <div className={styles.container}>
                <h2 className={styles.title}>Mis certificados y formación</h2>
                <p className={styles.description}>
                    Aquí puedes ver alguno de los estudios, títulos y certificaciones que he obtenido para seguir
                    creciendo en el mundo de la nutrición. Cada uno de ellos me ayudará a ofrecerte siempre los mejores
                    consejos y soluciones.
                </p>
                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className={styles.swiper}
                >
                    {certificates.map((certificate, index) => (
                        <SwiperSlide key={index} className={styles.slide}>
                            <img src={certificate} alt={`Certificado ${index + 1}`} className={styles.image} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default CertificatesSection;