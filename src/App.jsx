import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { asyncSaveAssessmentAspect, asyncToggleAssessmentAspect } from './states/assessments/action';
import List from './components/List'

function App() {

  const dispatch = useDispatch();

  const onToggle = ({value, aspectId, idStudent}) => {
    dispatch(asyncToggleAssessmentAspect({value, aspectId, idStudent}))
  }
  
  const onSave = () => {
    dispatch(asyncSaveAssessmentAspect());
  };

  return (
    <div className="App">
      <List 
        onSave={onSave} 
        onToggle={onToggle} 
      />
    </div>
  )
}

export default App
