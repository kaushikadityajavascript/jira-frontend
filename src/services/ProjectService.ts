import api from "./api";

export const getAllProjects = () => api.get("/projects");
export const getProjectById = (projectId: string) =>api.get(`/projects/${projectId}`);
export const createProject = (data: any) => api.post("/projects", data);
export const updateProject = (id: string, data: any) => api.put(`/projects/${id}`, data);
