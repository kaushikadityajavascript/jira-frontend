import React, { useEffect, useState } from "react";
import api from '../services/api';
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import CreateSprintModal from "../components/sprint/createSprintModal";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [showSprintModal, setShowSprintModal] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setProjects(res.data.projects);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    }
  };

  const handleCreate = async () => {
    try {
      await api.post("/projects", {
        name: name,
        description: description,
        createdBy: user._id,
        members: [user._id],
      });
      setName("");
      setDescription("");
      fetchProjects();
    } catch (err) {
      console.error("Project creation failed", err);
    }
  };

  const openSprintModal = (project: any) => {
    setSelectedProject(project);
    setShowSprintModal(true);
  };

  const handleSprintCreated = () => {
    setShowSprintModal(false);
    setSelectedProject(null);
    // optionally refetch sprints or project
  };

  useEffect(() => {
    if (user) {
      fetchProjects();
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Projects</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="New Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="New Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-4">
        {Array.isArray(projects) && projects.length > 0 ? (
          projects.map((proj: any) => (
            <li
              key={proj._id}
              className="p-4 border rounded shadow bg-white"
            >
              <div
                className="cursor-pointer hover:underline text-lg font-medium"
                onClick={() => navigate(`/projects/${proj._id}`)}
              >
                {proj.name}
              </div>
              <p className="text-sm text-gray-600">{proj.description}</p>
              <div className="mt-2 flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  Created: {new Date(proj.createdAt).toLocaleDateString()}
                </span>
                <button
                  onClick={() => openSprintModal(proj)}
                  className="text-sm bg-green-600 text-white px-3 py-1 rounded"
                >
                  + Sprint
                </button>
              </div>
            </li>
          ))
        ) : (
          <p className="text-gray-500">No projects found</p>
        )}
      </ul>

      {/* Sprint Modal */}
      {showSprintModal && selectedProject && (
        <CreateSprintModal
        isOpen={showSprintModal}
        projectId={selectedProject._id}
        onClose={() => setShowSprintModal(false)}
        onSprintCreated={handleSprintCreated}
      />
      )}
    </div>
  );
};

export default Dashboard;
