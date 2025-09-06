import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LinkButton from '../layout/LinkButton';
import styles from './Projects.module.css';

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await fetch("http://localhost:5000/projects");
            if (!response.ok) {
                throw new Error('Erro ao buscar projetos');
            }
            const data = await response.json();
            setProjects(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir este projeto?')) {
            try {
                const response = await fetch(`http://localhost:5000/projects/${id}`, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    setProjects(projects.filter(project => project.id !== id));
                } else {
                    alert('Erro ao excluir projeto');
                }
            } catch (err) {
                alert('Erro ao excluir projeto: ' + err.message);
            }
        }
    };

    const handleEdit = (id) => {
        navigate(`/project/${id}`);
    };

    if (loading) {
        return <div className={styles.loading}>Carregando projetos...</div>;
    }

    if (error) {
        return <div className={styles.error}>Erro: {error}</div>;
    }

    return (
        <div className={styles.projects_container}>
            <div className={styles.title_container}>
                <h1>Meus Projetos</h1>
                <LinkButton to="/newproject" text="Criar Projeto" />
            </div>

            {projects.length === 0 ? (
                <p className={styles.no_projects}>Nenhum projeto encontrado. <LinkButton to="/newproject" text="Criar primeiro projeto" /></p>
            ) : (
                <div className={styles.projects_grid}>
                    {projects.map((project) => (
                        <div key={project.id} className={styles.project_card}>
                            <h3>{project.name}</h3>
                            <p className={styles.budget}>
                                <span>Orçamento:</span> R$ {project.budget}
                            </p>
                            <p className={styles.category}>
                                <span>Categoria:</span> {project.category?.name || 'Não definida'}
                            </p>
                            <div className={styles.card_actions}>
                                <button
                                    className={styles.edit_btn}
                                    onClick={() => handleEdit(project.id)}
                                >
                                    Editar
                                </button>
                                <button
                                    className={styles.delete_btn}
                                    onClick={() => handleDelete(project.id)}
                                >
                                    Excluir
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Projects;
