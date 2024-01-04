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

function saveAssesmentAspectActionCreator(value) {
  return {
    type: ActionType.SAVE_ASSESSMENT_ASPECT,
    payload: {
      value,
    },
  };
}

function asyncReceiveAssesmentAspect() {
  return async (dispatch) => {
    try {
      const assessmentAspects = await getAssessmentAspect();
      // console.log(assessmentAspects)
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
      console.log(assessmentAspects)
      // dispatch(toggleAssesmentAspectActionCreator(assessmentAspect));
    } catch (error) {
      alert(error.message);
    }
  };
}

function asyncSaveAssessmentAspect({value, aspectId, idStudent}) {
  return async (dispatch) => {
    try {
      const assessmentAspect = await saveAssessmentAspect({value, aspectId, idStudent});
      dispatch(saveAssesmentAspectActionCreator(assessmentAspect));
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
