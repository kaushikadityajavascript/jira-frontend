import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSprintsByProject } from "../../services/sprintApi";

export default function SprintList() {
const { projectId } = useParams<{ projectId: string }>();
  const [sprints, setSprints] = useState([]);

  useEffect(() => {
    const fetchSprints = async () => {
      if (!projectId) return; 
      const res = await getSprintsByProject(projectId);
      console.log("======sprint-data======", res);
      setSprints(res);
    };
    fetchSprints();
  }, [projectId]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Sprints</h2>
      {sprints.map((sprint: any) => (
        <div key={sprint._id} className="border rounded p-3 mb-3">
          <h3 className="text-lg font-semibold">{sprint.name}</h3>
          <p className="text-sm">{sprint.goal}</p>
          <p className="text-sm text-gray-600">
            {sprint.startDate} → {sprint.endDate}
          </p>
          <div className="flex gap-3 mt-2">
            <Link
              to={`/sprints/${sprint._id}/assign`}
              className="text-blue-600 underline"
            >
              Assign Issues
            </Link>
            <Link
              to={`/sprints/${sprint._id}/board`}
              className="text-green-600 underline"
            >
              View Board
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
