import { ActionType } from "./action";

function assessmentAspectReducer(assessmentAspects = {}, action = {}) {
    switch (action.type) {
        case ActionType.RECEIVE_ASSESSMENT_ASPECT:
            return action.payload.assessmentAspects;
        case ActionType.TOOGLE_ASSESSMENT_ASPECT:
            return action.payload.assessmentAspects;
        case ActionType.SAVE_ASSESSMENT_ASPECT:
            return action.payload.assessmentAspects;
        default:
            return assessmentAspects;
    }
}

export default assessmentAspectReducer;