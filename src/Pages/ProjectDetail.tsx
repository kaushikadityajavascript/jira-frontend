import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProjectById } from "../services/ProjectService";
import SprintList from "../components/sprint/SprintList";

interface Project {
  _id: string;
  name: string;
  description?: string;
  // add any other fields as needed
}


export default function ProjectDetail() {
  const { projectId } = useParams();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      const res = await getProjectById(projectId!);
      setProject(res.data);
    };
    fetchProject();
  }, [projectId]);

  if (!project) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="text-gray-600 mb-4">{project.description}</p>

      <hr className="my-4" />

      <SprintList />
    </div>
  );
}
