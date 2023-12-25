import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from './students/reducer';

const store = configureStore({
    reducer: {
        students: studentsReducer
    }
});

export default store;