import { ActionType } from "./action";

function assessmentAspectReducer(assessmentAspects = {}, action = {}) {
    switch (action.type) {
        case ActionType.TOOGLE_ASSESSMENT_ASPECT:
            return assessmentAspects;
        case ActionType.SAVE_ASSESSMENT_ASPECT:
            return action.payload.assessmentAspects;
        default:
            return assessmentAspects;
    }
}

export default assessmentAspectReducer;