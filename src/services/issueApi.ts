import api from "./api"; 

export const fetchIssues = async (projectId: string, sprintId?: string | null) => {
  const params: any = { projectId };

  if (sprintId !== undefined) {
    params.sprintId = sprintId === null ? "null" : sprintId;
  }

  const res = await api.get("/issues", { params });
  return res.data;
};
