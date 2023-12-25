import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { asyncReceiveStudents } from './states/students/action';
import List from './components/List'

function App() {
  const {
    students = []
  } = useSelector((states) => states)

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncReceiveStudents())
  }, [dispatch])

  const onSave = (students) => {
    dispatch()
  } 
  return (
    <div className="App">
      <List students={students} onSave={onSave} />
    </div>
  )
}

export default App
