import { useState } from "react"

function App() { 
  const [done, setDone] = useState(0)
 
  return (
    <main>
      <h1>Studyflow</h1>
      <p>Afgerond: {done}</p> 
      <button type="button"onClick={ () => setDone(done +1)}>
        markeer Afgerond
      </button>
    </main>
  )
}

export default App
