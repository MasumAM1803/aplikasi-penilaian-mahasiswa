import { getAllStudent } from '../../utils/local-data';

const ActionType = {
  RECEIVE_STUDENTS: 'RECEIVE_STUDENTS',
};

function receiveStudentsActionCreator(students) {
  return {
    type: ActionType.RECEIVE_STUDENTS,
    payload: {
      students,
    },
  };
}

function asyncReceiveStudents() {
  return async (dispatch) => {
    try {
      const students = await getAllStudent();
      dispatch(receiveStudentsActionCreator(students));
    } catch (error) {
      alert(error.message);
    }
  };
}

export {
  ActionType,
  asyncReceiveStudents,
};
