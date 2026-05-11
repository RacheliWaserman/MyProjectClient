import { createSlice } from "@reduxjs/toolkit";

// מצב התחלתי (initial state)
const initialState = {
  projectsArr: [], // מערך של פרויקטים
  appartmentsArr: [], // מערך של דירות
  isManager: false, // האם המשתמש הוא מנהל
};

// יצירת ה-slice
const ProjectSlice = createSlice({
  name: "projects", // שם ה-slice
  initialState, // מצב התחלתי
  reducers: {
    // פעולה להוספת פרויקט חדש
    addProject: (state, action) => {
      const newProject = action.payload;
      state.projectsArr = [...state.projectsArr, newProject];
    },

    // פעולה להוספת דירה חדשה
    addAppartment: (state, action) => {
      const newAppartment = action.payload;
      state.appartmentsArr = [...state.appartmentsArr, newAppartment];
    },

    // פעולה להגדיר את כל הדירות
    setAppartments: (state, action) => {
      const allAppartments = action.payload;
      state.appartmentsArr = allAppartments;
    },

    // פעולה להגדיר את כל הפרויקטים
    setProject: (state, action) => {
      const projects = action.payload; // תיקון הטעות בכתיב "projcts" ל-"projects"
      state.projectsArr = projects;
      console.log(state.projectsArr); // הדפסת הפרויקטים למעקב
    },

    // פעולה להגדיר את הסטטוס של המנהל (האם המשתמש הוא מנהל)
    setIsManager: (state, action) => {
      state.isManager = action.payload;
    },
  },
});

// ייצוא הפעולות שניתן להשתמש בהן בקוד
export const {  addProject, setProject, addAppartment, setIsManager, setAppartments, setLeads} = ProjectSlice.actions;
// ייצוא ה-reducer
export default ProjectSlice.reducer;