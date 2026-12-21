import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from 'motion/react';

export const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Bloque que entra subiendo y creciendo al llegar a la pantalla. */
export const Reveal: React.FC<{
    children: React.ReactNode;
    delay?: number;
    className?: string;
    style?: React.CSSProperties;
}> = ({ children, delay = 0, className, style }) => {
    const reduce = useReducedMotion();
    if (reduce) {
        return (
            <div className={className} style={style}>
                {children}
            </div>
        );
    }
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, y: 70, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
};

/** Título que hace zoom ligado al scroll mientras entra en pantalla. */
export const ZoomTitle: React.FC<{
    children: React.ReactNode;
    className?: string;
    origin?: string;
    as?: 'h2' | 'p';
}> = ({ children, className, origin = '50% 50%', as = 'h2' }) => {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.5'] });
    const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
    const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
    const Tag = as === 'h2' ? motion.h2 : motion.p;
    return (
        <div ref={ref}>
            <Tag className={className} style={reduce ? undefined : { scale, opacity, transformOrigin: origin }}>
                {children}
            </Tag>
        </div>
    );
};

/** Forma orgánica que gira, se desplaza y cambia de silueta según el scroll. */
export const MorphShape: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 220]);
    const y = useTransform(scrollYProgress, [0, 1], [160, -200]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.15, 0.9]);
    const borderRadius = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [
            '42% 58% 63% 37% / 41% 44% 56% 59%',
            '30% 70% 70% 30% / 30% 30% 70% 70%',
            '50% 50% 50% 50% / 50% 50% 50% 50%',
        ]
    );
    return (
        <motion.div
            ref={ref}
            aria-hidden="true"
            className={className}
            style={reduce ? style : { ...style, rotate, y, scale, borderRadius }}
        />
    );
};

/**
 * true en pantallas estrechas (para ajustar los recortes de la portada).
 * Arranca en true a propósito: el HTML que se exporta es estático, así que el móvil
 * recibe ya la portada sin animación sin depender de que cargue e hidrate el JS.
 * El escritorio pasa a la versión animada en cuanto se ejecuta el efecto.
 */
export function useIsNarrow(breakpoint = 767) {
    const [narrow, setNarrow] = useState(true);
    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
        const update = () => setNarrow(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, [breakpoint]);
    return narrow;
}

/**
 * true on phones and tablets, including iPad landscape.
 * Safari/iOS changes the visual viewport when the address bar shows or hides,
 * which desyncs the sticky scroll animation. Coarse pointers cover touch iPads
 * wider than 1024px. Starts true so the static HTML export is already safe.
 */
export function useCompactHero() {
    const [compact, setCompact] = useState(true);
    useEffect(() => {
        const mq = window.matchMedia('(max-width: 1024px), (pointer: coarse), (hover: none), (max-height: 500px)');
        const update = () => setCompact(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);
    return compact;
}

/**
 * Progreso (0 → 1) de un tramo alto con contenido fijo (sticky):
 * 0 cuando su borde superior llega arriba y 1 cuando su borde inferior toca el final de la pantalla.
 * Se calcula con el scroll de la página para que sea estable en todos los navegadores.
 */
export function useTrackProgress(ref: React.RefObject<HTMLElement | null>): MotionValue<number> {
    const { scrollY } = useScroll();
    const [box, setBox] = useState({ start: 0, length: 1 });
    useEffect(() => {
        const measure = () => {
            const el = ref.current;
            if (!el) return;
            const top = el.getBoundingClientRect().top + window.scrollY;
            const sticky = el.firstElementChild as HTMLElement | null;
            const stickTop = sticky ? parseFloat(getComputedStyle(sticky).top) || 0 : 0;
            const length = Math.max(1, el.offsetHeight - (sticky ? sticky.offsetHeight : window.innerHeight));
            setBox({ start: top - stickTop, length });
        };
        measure();
        const ro = new ResizeObserver(measure);
        if (ref.current) ro.observe(ref.current);
        window.addEventListener('resize', measure);
        window.addEventListener('load', measure);
        return () => {
            ro.disconnect();
            window.removeEventListener('resize', measure);
            window.removeEventListener('load', measure);
        };
    }, [ref]);
    return useTransform(scrollY, (y) => Math.min(1, Math.max(0, (y - box.start) / box.length)));
}
