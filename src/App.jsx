import { useState } from 'react'
import Hero from './components/Hero/Hero'
import Main from './components/Main/Main'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>app</h1> */}
      <Hero/>
      <Main/>
      <h1>sdfsdfsd</h1>
    </>
  )
}

export default App
