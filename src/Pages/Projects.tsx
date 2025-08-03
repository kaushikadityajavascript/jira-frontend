import { useEffect, useState } from "react";
import { getAllProjects, createProject, updateProject } from "../services/ProjectService";
import ProjectForm from "../components/ProjectForm";
import ProjectCard from "../components/ProjectCard";
import { useNavigate } from "react-router-dom";


export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState(null);

  const navigate = useNavigate();

  const fetchProjects = async () => {
    const res = await getAllProjects();
    setProjects(res.data.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (data: any) => {
    if (editProject) {
      await updateProject(editProject._id, data);
    } else {
      await createProject(data);
    }
    setShowForm(false);
    setEditProject(null);
    fetchProjects();
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Projects</h1>
      <button
        className="bg-green-500 text-white px-4 py-2 mb-4 rounded"
        onClick={() => {
          setEditProject(null);
          setShowForm(true);
        }}
      >
        + New Project
      </button>

      {showForm && (
        <ProjectForm
          onSubmit={handleSubmit}
          initialData={editProject}
          onCancel={() => {
            setShowForm(false);
            setEditProject(null);
          }}
        />
      )}

      <div className="grid gap-4">
        {projects.map((p: any) => (
          <ProjectCard key={p._id} project={p} onEdit={(proj: any) => {
            setEditProject(proj);
            setShowForm(true);
          }}
          onClick={() => navigate(`/projects/${p._id}`)}
          />
        ))}
      </div>
    </div>
  );
}
