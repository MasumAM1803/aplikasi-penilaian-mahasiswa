import { configureStore } from "@reduxjs/toolkit";
import assessmentsReducer from './assessments/reducer';

const store = configureStore({
    reducer: {
        assessmentAspects: assessmentsReducer
    }
});

export default store;