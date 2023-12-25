import { ActionType } from "./action";

function studentsReducer(students = [], action = {}) {
    switch (action.type) {
        case ActionType.RECEIVE_STUDENTS:
            return action.payload.students;
        default:
            return students;
    }
}

export default studentsReducer;