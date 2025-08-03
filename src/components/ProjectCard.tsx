import React, { useState } from "react";
import CreateSprintModal from "../components/sprint/createSprintModal";

export default function ProjectCard({ project, onEdit, onClick }: any) {
  const [showSprintModal, setShowSprintModal] = useState(false);

  return (
    <>
      <div
        className="border p-4 rounded shadow hover:bg-gray-100 cursor-pointer"
        onClick={onClick}
      >
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold">{project.name}</h2>
            <p className="text-sm text-gray-600">{project.description}</p>
          </div>
          <div className="flex gap-2">
            <button
              className="bg-blue-500 text-white px-3 py-1 rounded"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(project);
              }}
            >
              Edit
            </button>
            <button
              className="bg-indigo-600 text-white px-2 py-1 rounded"
              onClick={(e) => {
                e.stopPropagation();
                setShowSprintModal(true);
              }}
            >
              + Sprint
            </button>
          </div>
        </div>
      </div>

      <CreateSprintModal
        isOpen={showSprintModal}
        onClose={() => setShowSprintModal(false)}
        projectId={project._id}
        onSprintCreated={() => {
          // Optional: refresh sprint list or show toast
        }}
      />
    </>
  );
}
