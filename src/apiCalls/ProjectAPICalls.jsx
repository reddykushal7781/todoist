import { axiosInstance } from "../utils/index";

export const fetchProjects = async () => {
  try {
    const response = await axiosInstance.get("/projects");
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const addAProject = async (newProject) => {
  try {
    const response = await axiosInstance.post("/projects", newProject);
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const updateProject = async (projectId, newValue) => {
  try {
    const response = await axiosInstance.post(
      `/projects/${projectId}`,
      newValue
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const deleteProject = async (projectId) => {
  try {
    const response = await axiosInstance.delete(`/projects/${projectId}`);
    return response.data;
  } catch (err) {
    console.log(err);
  }
};