import './Experience.css';

const experiences = [
  {
    role: 'Associate, Engineering Team',
    company: 'RTV Tech Systems Pvt. Ltd.',
    period: 'July 2025 - September 2026',
    highlights: [
      'Developed and maintained enterprise web applications using ASP.NET Web Forms, C#, JavaScript, HTML, CSS, and Bootstrap.',
      'Investigated and resolved production and UAT defects across frontend code, ASP.NET code-behind, session handling, and database interactions.',
      'Wrote, modified, and optimized SQL queries, stored procedures, and functions in MS SQL Server and PostgreSQL, supporting the database migration.',
      'Remediated VAPT findings assessed with Burp Suite: hardened IIS/web.config (CORS policy, security headers, restricted HTTP methods), upgraded vulnerable libraries, and added input validation.',
      'Fixed an authentication-bypass vulnerability (URL-based session handling) so protected pages redirect unauthenticated users to login; validated in UAT behind the WAF.',
    ],
  },
];

export default function Experience() {
    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 className="section-title">Experience</h2>
                <p className="section-subtitle">
                    Hands-on industry experience building, securing, and maintaining enterprise web systems.
                </p>

                <div className="experience-timeline">
                    {experiences.map((exp) => (
                        <article key={exp.company} className="experience-item">
                            <span className="timeline-dot" aria-hidden="true" />
                            <div className="experience-header">
                                <div>
                                    <h3 className="experience-role">{exp.role}</h3>
                                    <p className="experience-company">{exp.company}</p>
                                </div>
                                <span className="experience-date">{exp.period}</span>
                            </div>

                            <ul className="experience-highlights">
                                {exp.highlights.map((point, index) => (
                                    <li key={index}>{point}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}