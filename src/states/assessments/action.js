import { getAssessmentAspect, toggleAssessmentAspect, saveAssessmentAspect } from '../../utils/local-data';

const ActionType = {
  RECEIVE_ASSESSMENT_ASPECT: 'RECEIVE_ASSESSMENT_ASPECT',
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
// function saveAssesmentAspectActionCreator() {
//   return {
//     type: ActionType.SAVE_ASSESSMENT_ASPECT,
//   };
// }

function asyncReceiveAssesmentAspect() {
  return async (dispatch) => {
    try {
      const assessmentAspects = await getAssessmentAspect();
      dispatch(receiveAssesmentAspectActionCreator(assessmentAspects));
    } catch (error) {
      alert(error.message);
    }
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
      
      // saveAssessmentAspect();
      // dispatch(saveAssesmentAspectActionCreator());
    } catch (error) {
      alert(error.message);
    }
  };
}

export {
  ActionType,
  asyncReceiveAssesmentAspect,
  asyncToggleAssessmentAspect,
  asyncSaveAssessmentAspect,
};
