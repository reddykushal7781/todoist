import { createSlice } from '@reduxjs/toolkit';
import { act } from 'react';

const initialState = {
    projects: [],
    tasks: [],
    loading: true,
}

export const storeSlice = createSlice({
    name: 'todoist',
    initialState,
    reducers: {
        setProjects: (state, action) => {
            state.projects = action.payload;
        },
        setTasks: (state, action) => {
            state.tasks = action.payload
        },
        setLoading: (state) => {
            state.loading = false;
        },
        setAddNewProject: (state, action) => {
            state.projects = [...state.projects, action.payload];
        },
        setDeleteProject: (state, action) => {
            state.projects = state.projects.filter((project) => project.id != action.payload);
        },
        setAddToFavorites: (state, action) => {
            state.projects = state.projects.map((project) => {
                if(project.id == action.payload){
                    project.is_favorite = true;
                }
                return project;
            })
        },
        setRemoveFromFavorites: (state, action) => {
            state.projects = state.projects.map((project) => {
                if(project.id == action.payload){
                    project.is_favorite = false;
                }
                return project;
            })
        },
        setEditProject: (state, action) => {
            state.projects = state.projects.map((project) => {
                if(project.id == action.payload.id){
                    return action.payload;
                }
                return project;
            })
        },
        setAddTask: (state, action) => {
            console.log('Here to add a task',state, action.payload);
            state.tasks = [...state.tasks, action.payload]
        },
        setDeleteTask: (state, action) => {
            console.log('Here to delete a task',state.tasks, action.payload);
            state.tasks = state.tasks.filter((task) => task.id != action.payload);
        },
        setEditTask: (state, action) => {
            state.tasks = state.tasks.map((task) => {
                if(task.id == action.payload.id){
                    return action.payload;
                }
                else return task;
            })
        },
        setCloseTask: (state, action) => {
            state.tasks = state.tasks.filter((task) => task.id != action.payload);
        },
    }
})

export const {
    setProjects,
    setTasks,
    setLoading,
    setAddNewProject,
    setDeleteProject,
    setAddToFavorites,
    setRemoveFromFavorites,
    setEditProject,
    setAddTask,
    setDeleteTask,
    setEditTask,
    setCloseTask,
} = storeSlice.actions;

export default storeSlice.reducer;
