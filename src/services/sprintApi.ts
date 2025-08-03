import api from "./api"; 

export const createSprint = async (data: {
  name: string;
  goal?: string;
  startDate: string;
  endDate: string;
  project: string;
}) => {
  const response = await api.post("/sprints", data);
  return response.data;
};

export const getSprintsByProject = async (projectId: string) => {
  const response = await api.get(`/sprints?projectId=${projectId}`);
  console.log("======response.data", response.data);
  return response.data;
};

export const assignIssuesToSprint = async (sprintId: string, issueIds: string[]) => {
  const response = await api.post("/sprints/assign-issues", {
    sprintId,
    issueIds,
  });
  return response.data;
};

export const getSprintBoard = async (sprintId: string) => {
  const response = await api.get(`/sprints/board/${sprintId}`);
  return response.data;
};
