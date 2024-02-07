import { toggleAssessmentAspect, saveAssessmentAspect } from '../../utils/local-data';

const ActionType = {
  TOOGLE_ASSESSMENT_ASPECT: 'TOOGLE_ASSESSMENT_ASPECT',
  SAVE_ASSESSMENT_ASPECT: 'SAVE_ASSESSMENT_ASPECT',
};

function receiveAssesmentAspectActionCreator(assessmentAspects) {
  return {
    type: ActionType.RECEIVE_ASSESSMENT_ASPECT,
    payload: {
      assessmentAspects,
    },
  };
}

function toggleAssesmentAspectActionCreator(assessmentAspects) {
  return {
    type: ActionType.TOOGLE_ASSESSMENT_ASPECT,
    payload: {
      assessmentAspects,
    },
  };
}

function saveAssesmentAspectActionCreator(assessmentAspects) {
  return {
    type: ActionType.SAVE_ASSESSMENT_ASPECT,
    payload: {
      assessmentAspects,
    },
  };
}

function asyncToggleAssessmentAspect({value, aspectId, idStudent}) {
  return async (dispatch) => {
    try {
      const assessmentAspects = await toggleAssessmentAspect({value, aspectId, idStudent});
      dispatch(toggleAssesmentAspectActionCreator(assessmentAspects));
    } catch (error) {
      alert(error.message);
    }
  };
}

function asyncSaveAssessmentAspect() {
  return async (dispatch) => {
    try {
      const assessmentAspects = await saveAssessmentAspect();
      dispatch(saveAssesmentAspectActionCreator(assessmentAspects));
    } catch (error) {
      alert(error.message);
    }
  };
}

export {
  ActionType,
  asyncToggleAssessmentAspect,
  asyncSaveAssessmentAspect,
};
