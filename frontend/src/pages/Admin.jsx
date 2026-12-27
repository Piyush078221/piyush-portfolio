import { useEffect, useState } from 'react';
import './Admin.css';
import { ArrowLeft, LogOut, Plus, Trash2 } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Admin() {
    const [token, setToken] = useState(() => localStorage.getItem('adminToken') || '');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    const [tab, setTab] = useState('messages');

    const [messages, setMessages] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);

    const [newProject, setNewProject] = useState({
        title: '',
        description: '',
        techStack: '',
        githubUrl: '',
        liveUrl: '',
    });

    const authHeaders = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const [msgRes, projRes] = await Promise.all([
                fetch(`${API_URL}/admin/messages`, {headers: authHeaders}),
                fetch(`${API_URL}/projects`),
            ]);

            if (msgRes.status === 401) {
                handleLogout();
                return;
            }

            setMessages(await msgRes.json());
            setProjects(await projRes.json());
        } catch (err) {
            console.error('Admin fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchData();
    }, [token]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoginError('');
        try {
            const res = await fetch(`${API_URL}/admin/login`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({password}),
            });
            const data = await res.json();
            if (!res.ok) {
                setLoginError(data.error || 'Login failed');
                return;
            }
            localStorage.setItem('adminToken', data.token);
            setToken(data.token);
            setPassword('');
        } catch {
            setLoginError('Could not reach server.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setToken('');
        setMessages([]);
    };

    const deleteMessage = async (id) => {
        await fetch(`${API_URL}/admin/messages/${id}`, {
            method: 'DELETE',
            headers: authHeaders,
        });
        setMessages((prev) => prev.filter((m) => m._id !== id));
    };

    const addProject = async (e) => {
        e.preventDefault();
        const res = await fetch(`${API_URL}/admin/projects`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify(newProject),
        });
        if (res.ok) {
          const created = await res.json();
          setProjects((prev) => [created, ...prev]);
          setNewProject({ title: '', description: '', techStack: '', githubUrl: '', liveUrl: '' });
        }
    };

    const deleteProject = async (id) => {
        await fetch(`${API_URL}/admin/projects/${id}`, {
            method: 'DELETE',
            headers: authHeaders,
        });
        setProjects((prev) => prev.filter((p) => p._id !== id));
    };

    if (!token) {
        return (
            <div className="admin-login-wrap">
                <form className="admin-login-card" onSubmit={handleLogin}>

                    <h1>Admin Login</h1>
                    <p>Sign in to manage portfolio messages and projects.</p>

                    <input type="password" className="admin-input" placeholder="Admin password" value={password} onChange={(e) => setPassword(e.target.value)} required 
                    />

                    {loginError && <p className="admin-error">{loginError}</p>}
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Sign In
                    </button>
                    <a href="/" className="btn btn-outline" style={{ width: '100%', marginTop: '0.75rem' }}>
                        <ArrowLeft size={16} /> Back to Portfolio
                    </a>
                </form>
            </div>
        );
    }

    return (
        <div className="admin-page">
            <div className="container">
                <header className="admin-header">
                    <div>
                        <h1 style={{fontSize: '1.6rem'}}>Admin Dashboard</h1>
                        <p className="admin-meta">Manage contact messages and featured projects.</p>
                    </div>

                    <div className="admin-header-actions">
                        <a href="/" className="btn btn-outline">
                            <ArrowLeft size={16} /> Site
                        </a>
                        <button type="button" className="btn btn-outline" onClick={handleLogout}>
                            <LogOut size={16} /> Logout
                        </button>
                    </div>
                </header>

                <div className="admin-tabs">
                    <button type="button" className={`filter-pill ${tab === 'messages' ? 'active' : ''}`} onClick={() => setTab('messages')}>
                        Mesages ({messages.length})
                    </button>

                    <button type="button" className={`filter-pill ${tab === 'projects' ? 'active' : ''}`} onClick={() => setTab('projects')}>
                        Projects ({projects.length})
                    </button>
                </div>

                {loading && <p className="admin-meta">Loading...</p>}

                {!loading && tab === 'messages' && (
                    <div className="admin-list">
                        {messages.length === 0 ? (
                            <p className="admin-meta">No contact messages yet.</p>
                        ) : (
                            messages.map((msg) => (
                                <article key={msg._id} className="admin-card">
                                    <div className="admin-card-top">
                                        <div>
                                            <h3>{msg.name}</h3>
                                            <p className="admin-meta">
                                                <a href={`mailto:${msg.email}`}>{msg.email}</a> ·{' '}
                                                {new Date(msg.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <button type="button" className="btn-danger-ghost" onClick={() => deleteMessage(msg._id)}>
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                    <p className="admin-message-text">
                                        {msg.message}
                                    </p>
                                </article>
                            ))
                        )}
                    </div>
                )}

                {!loading && tab === 'projects' && (
                    <>
                     <form className="admin-form" onSubmit={addProject}>
                        <h3 style={{fontSize: '1.1rem'}}>Add New Project</h3>
                        <input className="admin-input"
                            placeholder="Project Title"
                            value={newProject.title}
                            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} required
                        />
                        <textarea className="admin-textarea"
                            rows="3"
                            placeholder="Short description"
                            value={newProject.description}
                            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} required
                        />
                        <input className="admin-input"
                            placeholder="Tech stack (comma-separated, e.g. React, Node.js, MongoDB)"
                            value={newProject.techStack}
                            onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })} required
                        />
                        <input className="admin-input"
                            placeholder="GitHub URL (optional)"
                            value={newProject.githubUrl}
                            onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                        />
                        <input className="admin-input"
                            placeholder="Live Demo URL (optional)"
                            value={newProject.liveUrl}
                            onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
                        />
                        <button type="submit" className="btn btn-primary" style={{justifySelf: 'start'}}>
                            <Plus size={16} /> Add Project
                        </button>
                     </form>

                     <div className="admin-list">
                        {projects.map((proj) => (
                            <article key={proj._id} className="admin-card">
                                <div className="admin-card-top">
                                    <div>
                                        <h3>{proj.title}</h3>
                                        <p className="admin-meta">{proj.techStack.join(', ')}</p>
                                    </div>
                                    <button type="button" className="btn-danger-ghost" onClick={() => deleteProject(proj._id)}>
                                        <Trash2 size={14} /> Delete
                                    </button>
                                </div>
                                <p className="admin-message-text">{proj.description}</p>
                            </article>
                        ))}
                     </div>
                    </>
                )}
            </div>
        </div>
    );
}