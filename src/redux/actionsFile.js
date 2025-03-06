import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '../utils/index';

const initialState = {
    projects: [],
    tasks: [],
    loading: true,
    error: null,
};

// Project Thunks
export const fetchProjects = createAsyncThunk('todoist/fetchProjects', async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get('/projects');
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setAddNewProject = createAsyncThunk('todoist/setAddNewProject', async (newProject, { rejectWithValue }) => {
    try {
        console.log(newProject);
        const response = await axiosInstance.post('/projects', newProject);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setEditProject = createAsyncThunk('todoist/setEditProject', async ({ projectId, newValue }, { rejectWithValue }) => {
    try {
        console.log(projectId,newValue);
        const response = await axiosInstance.post(`/projects/${projectId}`, newValue);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setAddToFavorites = createAsyncThunk('todoist/setAddToFavorites', async ({ projectId, newValue }, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post(`/projects/${projectId}`, newValue);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setRemoveFromFavorites = createAsyncThunk('todoist/setRemoveFromFavorites', async ({ projectId, newValue }, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post(`/projects/${projectId}`, newValue);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setDeleteProject = createAsyncThunk('todoist/setDeleteProject', async (projectId, { rejectWithValue }) => {
    try {
        await axiosInstance.delete(`/projects/${projectId}`);
        return projectId;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

// Task Thunks
export const fetchTasks = createAsyncThunk('todoist/fetchTasks', async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get('/tasks');
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setAddTask = createAsyncThunk('todoist/setAddTask', async (newTask, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post('/tasks', newTask);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setEditTask = createAsyncThunk('todoist/setEditTask', async ({ taskId, newValue }, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post(`/tasks/${taskId}`, newValue);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});


export const setDeleteTask = createAsyncThunk('todoist/setDeleteTask', async (taskId, { rejectWithValue }) => {
    try {
        await axiosInstance.delete(`/tasks/${taskId}`);
        return taskId;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const setCloseTask = createAsyncThunk('todoist/setCloseTask', async (taskId, { rejectWithValue }) => {
    try {
        await axiosInstance.delete(`/tasks/${taskId}/close`);
        return taskId;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

const storeSlice = createSlice({
    name: 'todoist',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Projects
        builder.addCase(fetchProjects.fulfilled, (state, action) => {
            state.projects = action.payload;
        });
        builder.addCase(setAddNewProject.fulfilled, (state, action) => {
            state.projects.push(action.payload);
        });
        builder.addCase(setEditProject.fulfilled, (state, action) => {
            console.log(action.payload);
            state.projects = state.projects.map((project) =>
                project.id === action.payload.id ? action.payload : project
            );
        });
        builder.addCase(setDeleteProject.fulfilled, (state, action) => {
            state.projects = state.projects.filter((project) => project.id !== action.payload);
        });
        builder.addCase(setAddToFavorites.fulfilled, (state, action) => {
            state.projects = state.projects.map((project) =>
                project.id === action.payload.projectId ? action.payload : project
            );
        });
        builder.addCase(setRemoveFromFavorites.fulfilled, (state, action) => {
            state.projects = state.projects.map((project) =>
                project.id === action.payload.id ? action.payload : project
            );
        });

        // Tasks
        builder.addCase(fetchTasks.fulfilled, (state, action) => {
            state.tasks = action.payload;
            state.loading = false;
        });
        builder.addCase(setAddTask.fulfilled, (state, action) => {
            state.tasks.push(action.payload);
        });
        builder.addCase(setEditTask.fulfilled, (state, action) => {
            state.tasks = state.tasks.map((task) =>
                task.id === action.payload.id ? action.payload : task
            );
        });
        builder.addCase(setDeleteTask.fulfilled, (state, action) => {
            state.tasks = state.tasks.filter((task) => task.id !== action.payload);
        });
        builder.addCase(setCloseTask.fulfilled, (state, action) => {
            state.tasks = state.tasks.filter((task) => task.id !== action.payload);
        });

        // Loading and Errors
        builder.addMatcher(
            (action) => action.type.endsWith('/pending'),
            (state) => {
                state.loading = true;
                state.error = null;
            }
        );
        builder.addMatcher(
            (action) => action.type.endsWith('/fulfilled') || action.type.endsWith('/rejected'),
            (state) => {
                state.loading = false;
            }
        );
        builder.addMatcher(
            (action) => action.type.endsWith('/rejected'),
            (state, action) => {
                state.error = action.payload;
            }
        );
    },
});

export default storeSlice.reducer;
