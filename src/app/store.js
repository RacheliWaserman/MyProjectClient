import { configureStore } from "@reduxjs/toolkit";

import projectsReducer from '../features/projects/ProjectSlice';


export const store = configureStore({
    reducer: {
        projects: projectsReducer,
    }
})

