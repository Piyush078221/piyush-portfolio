import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-badge">
                    <span className="hero-dot" />
                    Open to full-stack opportunities
                </div>

                <h1 className="hero-title">
                    Building modern <span>full-stack</span> web experiences.
                </h1>

                <p className="hero-description">
                    Hi, I&apos;m Piyush Choudhari - a developer based in Bhopal focused on clean interfaces, reliable REST APIs, and scalable apps with React, Node.js, Express, and modern databases.
                </p>

                <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary">
                        View Projects <ArrowRight size={18} />
                    </a>

                    <a href="/Piyush_Choudhari_Resume.pdf" download="Piyush_Choudhari_Resume.pdf" className="btn btn-outline">
                        <Download size={18} /> Resume
                    </a>

                    <a href="https://github.com/Piyush078221" target="_blank" rel="noreferrer" className="btn btn-outline">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                        Github
                    </a>
                </div>
            </div>
        </section>
    );
}