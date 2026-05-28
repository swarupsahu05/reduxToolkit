import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import AddTodo from './components/addTodo'
import Todos from './components/Todos'

function App() {

  return (
    <>
   <h1 className="text-5xl text-red-500 font-bold">
  Tailwind Working
</h1>

      <AddTodo />
      <Todos />
    </>
  )
}

export default App