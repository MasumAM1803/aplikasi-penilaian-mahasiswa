import useInput from '../hooks/useInput'

function Select({ id, idStudent, toggle }) {
    const [grade, handleGradeChange] = useInput(1)

    const gradeChanges = (e) => {
        const value = parseInt(e.target.value);
        const aspectId = id;

        handleGradeChange(value);
        toggle({value, aspectId, idStudent});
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