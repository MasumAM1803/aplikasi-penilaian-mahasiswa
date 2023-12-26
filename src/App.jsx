import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { asyncReceiveStudents } from './states/students/action';
import List from './components/List'

function App() {
  const [aspekPenilaian, setAspekPenilaian] = useState({})

  const onSave = (aspekPenilaian) => {
    setAspekPenilaian(setAspekPenilaian(aspekPenilaian))
    console.log(aspekPenilaian)
  } 
  return (
    <div className="App">
      <List onSave={onSave} />
    </div>
  )
}

export default App
