import { CareerSettingsForm } from './components/CareerSettingsForm'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">PathPilot AI</p>
        <h1>Career settings</h1>
        <p>
          Tell us your goal, current skill level, and interest so PathPilot can
          personalise your learning path.
        </p>
      </header>
      <CareerSettingsForm />
    </main>
  )
}

export default App
