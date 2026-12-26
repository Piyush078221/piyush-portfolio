import { GraduationCap } from "lucide-react";

const educationList = [
  {
    degree: 'B.Tech, Computer Science',
    institution: 'Truba Institute of Engineering & Information Technology, Bhopal',
    period: '2020 - 2024',
    score: 'CGPA: 7.74',
  },
  {
    degree: 'Higher Secondary (PCM)',
    institution: 'Sanskar Public School, Bhopal',
    period: '2018 - 2020',
    score: '',
  },
  {
    degree: 'Senior Secondary',
    institution: 'Mithi Gobindram Public School, Bhopal',
    period: '2017 - 2018',
    score: '',
  },
];

export default function Education() {
    return (
        <section id="education" className="section">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <p className="section-subtitle">
                    Academic background in computer science and engineering.
                </p>

                <div className="experience-timeline">
                    {educationList.map((edu) => (
                        <article key={edu.degree} className="education-card">
                            <div className="education-top">
                                <div>
                                    <h3 className="education-degree">{edu.degree}</h3>
                                    <p className="edu-school">{edu.institution}</p>
                                </div>
                                <GraduationCap size={22} className="education-icon" />
                            </div>

                            <div className="education-meta">
                                <span>{edu.period}</span>
                                {edu.score && <span className="education-score">
                                    {edu.score}
                                    </span>}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}