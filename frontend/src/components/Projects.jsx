import { useEffect, useState } from 'react';
import './Projects.css';
import { Code2, ExternalLink } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await fetch(`${API_URL}/projects`);
                if (!res.ok) throw new Error('Failed to load projects');
                const data = await res.json();
                setProjects(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">
                    A selection of full-stack and enterprise applications I&apos;ve built and worked on.
                </p>

                {loading && <p className="projects-status">Loading projects...</p>}
                {error && <p className="projects-status">Error: {error}</p>}

                {!loading && !error && (
                    <div className="projects-grid">
                        {projects.map((project) => (
                            <article key={project._id} className="project-card">
                                <div>

                                    <h3 className="project-title">
                                        {project.title}
                                    </h3>

                                    <p className="project-description">
                                        {project.description}
                                    </p>

                                    <div className="project-tags">
                                        {project.techStack?.map((tech) => (
                                            <span key={tech} className="tag">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                </div>

                                <div className="project-links">
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                    )}
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                                            <Code2 size={16} /> Source Code
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}