import { axiosInstance } from "../utils/index";

export const fetchTasks = async () => {
  try {
    const response = await axiosInstance.get("/tasks");
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const addTask = async (newTask) => {
  try {
    const response = await axiosInstance.post("/tasks", newTask);
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const updateTask = async (taskId, newValue) => {
  try {
    const response = await axiosInstance.post(`/tasks/${taskId}`, newValue);
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const deleteTask = async (taskId) => {
  try {
    const response = await axiosInstance.delete(`/tasks/${taskId}`);
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const closeTask = async (taskId) => {
  try {
    const response = await axiosInstance.delete(`/tasks/${taskId}/close`);
    return response.data;
  } catch (err) {
    console.log(err);
  }
};