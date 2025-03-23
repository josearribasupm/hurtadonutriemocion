import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Navbar: React.FC = () => {
    const { basePath } = useRouter();

    return (
        <nav>
            <ul>
                <li>
                    <Link href={`${basePath}/`}>Home</Link>
                </li>
                <li>
                    <Link href={`${basePath}/about`}>About</Link>
                </li>
                <li>
                    <Link href={`${basePath}/services`}>Services</Link>
                </li>
                <li>
                    <Link href={`${basePath}/contact`}>Contact</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;