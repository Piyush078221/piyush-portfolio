import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p>© {new Date().getFullYear()} Piyush Choudhari. Built with React, Express, &amp; MongoDB.</p>
                <div className="footer-links">

                    <a href="https://github.com/Piyush078221" target="_blank" rel="noreferrer">
                        GitHub
                    </a>

                    <a href="https://linkedin.com/in/piyush-choudhari-52973338b" target="_blank" rel="noreferrer">
                        LinkedIn
                    </a>

                    <a href="/admin" style={{fontSize: '0.85rem',color: 'var(--text-secondary)', opacity: 0.7}}>
                        Admin
                    </a>

                </div>
            </div>
        </footer>
    );
}