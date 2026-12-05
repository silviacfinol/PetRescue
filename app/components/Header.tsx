'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLink = {
    label: string;
    href: string;
}

const navLinks: NavLink[] = [
    { label: 'Home', href: '/' },
    { label: 'Mascotas', href: '/pets' }
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="header">
            <h1>PetRescue</h1>
            <nav>
                {navLinks.map((link) => (
                    <Link 
                    key={link.href}
                    href={link.href}
                    className={pathname === link.href ? 'active' : ""}
                    aria-current={pathname === link.href ? 'page' : undefined}>
                    {link.label}
                </Link>
            ))}
            </nav>
        </header>
    );
}