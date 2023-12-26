import useInput from '../hooks/useInput'

function Select({ id, gradeChange }) {
    const [grade, handleGradeChange] = useInput(1)

    let rows = []
    let i = 0
    let length = 10
    while (++i <= length) rows.push(i)

    const gradeChanges = (e) => {
        let gradeValue = e.target.value
        handleGradeChange(e.target.value)
        gradeChange({ gradeValue })
    }

    return (
        <select value={grade} onChange={gradeChanges}>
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