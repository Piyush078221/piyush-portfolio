import { useEffect, useState } from 'react';
import './Navbar.css';

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [ activeId, setActiveId] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 140;

            // Reset highlight when near the top (Hero section)
            if (window.scrollY < 200) {
                setActiveId('');
                return;
            }

            for (const item of navItems) {
                const el = document.getElementById(item.id);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPos >= top && scrollPos < top + height) {
                        setActiveId(item.id);
                        return;
                    }
                }
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, {passive: true});
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <a href="#" className="nav-logo">
                    Piyush<span>.</span>dev
                </a>
                <nav>
                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a href={`#${item.id}`} className={activeId === item.id ? 'active' : ''}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}