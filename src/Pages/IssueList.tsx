import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchIssues } from "../services/issueApi";

interface Issue {
  _id: string;
  title: string;
  type: string;
  status: string;
  priority: string;
  assignee?: { name: string };
  reporter: { name: string };
}

const IssueList = () => {
  const { projectId } = useParams();
  const [issues, setIssues] = useState<Issue[]>([]);

  useEffect(() => {
    const loadIssues = async () => {
      if (!projectId) return;
      const data = await fetchIssues(projectId);
      setIssues(data);
    };

    loadIssues();
  }, [projectId]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Issues</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Title</th>
            <th className="p-2">Type</th>
            <th className="p-2">Priority</th>
            <th className="p-2">Status</th>
            <th className="p-2">Assignee</th>
            <th className="p-2">Reporter</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue._id} className="border-t">
              <td className="p-2">{issue.title}</td>
              <td className="p-2">{issue.type}</td>
              <td className="p-2">{issue.priority}</td>
              <td className="p-2">{issue.status}</td>
              <td className="p-2">{issue.assignee?.name || "-"}</td>
              <td className="p-2">{issue.reporter.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IssueList;
