import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    items: ['C#', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['React', 'Node.js', 'Express.js', 'ASP.NET Web Forms', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Databases & ORM',
    items: ['PostgreSQL', 'MS SQL Server', 'MongoDB', 'MySQL', 'Prisma ORM'],
  },
  {
    title: 'Web, Security & Tools',
    items: [
      'REST APIs',
      'JWT Auth',
      'VAPT Remediation',
      'IIS / web.config',
      'Burp Suite',
      'Postman',
      'Git & GitLab',
    ],
  },
];

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>
                <p className="section-subtitle">
                    Tools and technologies I use across full-stack development, databases, and application security.
                </p>

                <div className="skills-grid">
                    {skillCategories.map((category) => (
                        <div key={category.title} className="skill-card">
                            <h3>{category.title}</h3>
                            <div className="skill-list">
                                {category.items.map((item) => (
                                    <span key={item} className="skill-pill">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}