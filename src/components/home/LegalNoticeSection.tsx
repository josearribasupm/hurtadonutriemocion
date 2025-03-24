import React from 'react';
import styles from './LegalNoticeSection.module.css';

const LegalNoticeSection: React.FC = () => {
    return (
        <section className={styles.legalNotice}>
            <div className={styles.container}>
                <h2 className={styles.title}>Aviso Legal</h2>
                <p className={styles.text}>
                    En cumplimiento de lo dispuesto en el Reglamento General de Protección de Datos 2016/679 del
                    Parlamento Europeo y del Consejo de 27 de abril de 2016, le informamos de que los datos personales
                    que puedan constar en este documento tienen como base jurídica la relación comercial mantenida entre
                    las partes; que los mismos quedan incorporados a un fichero cuyo responsable es MARÍA JOSÉ HURTADO
                    MOYANO; que serán utilizados con la finalidad de gestionar la relación comercial acordada, prestarle
                    los servicios solicitados e informarle sobre nuestros productos y servicios; que se conservarán
                    durante el plazo que se mantenga la relación comercial o finalizada esta subsista la posibilidad de
                    iniciarse nuevas relaciones; que Ud. Tiene derecho a presentar una reclamación ante la autoridad de
                    control competente por el uso indebido o inadecuado de los mismos; y que Ud. Tiene obligación de
                    facilitar los datos que resulten necesarios para el desarrollo de la relación comercial interesada,
                    pudiendo en caso de no aportarlos suponer la imposibilidad de llevarla a cabo.
                </p>
                <p className={styles.text}>
                    Ud. Podrá ejercitar, respecto a los datos recabados en la forma prevista en el apartado anterior, los
                    derechos reconocidos en la normativa indicada, y en particular los derechos de acceso,
                    rectificación, cancelación y oposición, limitación del tratamiento y portabilidad, así como el de
                    revocación del consentimiento para la cesión de sus datos. Los derechos referidos en el párrafo
                    anterior podrán ser ejercitados mediante solicitud escrita y firmada, acompañando fotocopia de su
                    DNI, dirigida al domicilio social de MARÍA JOSÉ HURTADO MOYANO. Los datos personales contenidos en
                    este fichero serán tratados conforme a las exigencias legales, adaptándose las medidas de seguridad
                    correspondientes para evitar su alteración, pérdida, tratamiento o acceso no autorizado. Se
                    entenderá que los datos facilitados por Ud. Son verdaderos, exactos y actualizados, siendo de su
                    responsabilidad las consecuencias que pudiera ocasionar a terceros la aportación de datos falsos e
                    inexactos.
                </p>
            </div>
        </section>
    );
};

export default LegalNoticeSection;