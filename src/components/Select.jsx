import { useEffect } from 'react';
import useInput from '../hooks/useInput'
import { asyncToggleAssessmentAspect } from '../states/assessments/action';
import { useDispatch } from 'react-redux';

function Select({ id, idStudent }) {
    const [grade, handleGradeChange] = useInput(1)

  const dispatch = useDispatch();

    const gradeChanges = (e) => {
        const value = parseInt(e.target.value);
        const aspectId = id;

        handleGradeChange(value);
        dispatch(asyncToggleAssessmentAspect({value, aspectId, idStudent}))
    }

    let rows = []
    let i = 0
    let length = 10
    while (++i <= length) rows.push(i)

    return (
        <select id={id} value={grade} onChange={gradeChanges}>
            {
                rows.map(function(i) {
                    return (
                        <option key={i} value={i}>{i}</option>
                    )
                })
            }
        </select>
    )
}

export default Select;