import { useEffect } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { asyncReceiveAssesmentAspect, asyncSaveAssessmentAspect } from './states/assessments/action';
import List from './components/List'

function App() {
  const { assessmentAspects } = useSelector((states) => states)

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncReceiveAssesmentAspect());
  }, [dispatch])

  
  const onSave = () => {
    dispatch(asyncSaveAssessmentAspect());
  };

  return (
    <div className="App">
      <List 
        assessmentAspects={assessmentAspects} 
        onSave={onSave} 
      />
    </div>
  )
}

export default App
