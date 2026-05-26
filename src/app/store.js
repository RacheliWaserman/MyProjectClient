import { configureStore } from "@reduxjs/toolkit";
import projectsReducer from '../features/Store/ProjectSlice'

export const store = configureStore({
    reducer: {
        projects: projectsReducer,
    }
})

