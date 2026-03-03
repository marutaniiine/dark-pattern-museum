import { useState } from 'react'
import Welcome from './components/Welcome'
import Gallery from './components/Gallery'
import ExhibitRoom from './components/ExhibitRoom'
import Results from './components/Results'
import type { Screen, ExhibitResult } from './types'
import './App.css'

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [currentExhibit, setCurrentExhibit] = useState(0)
  const [results, setResults] = useState<ExhibitResult[]>([])

  const handleExhibitComplete = (fellForIt: boolean) => {
    const result: ExhibitResult = { patternId: currentExhibit + 1, fellForIt }
    const newResults = [...results, result]
    setResults(newResults)

    if (currentExhibit < 9) {
      setCurrentExhibit(currentExhibit + 1)
    } else {
      setScreen('results')
    }
  }

  const handleStartAll = () => {
    setCurrentExhibit(0)
    setResults([])
    setScreen('exhibit')
  }

  const handleRetry = () => {
    setResults([])
    setCurrentExhibit(0)
    setScreen('exhibit')
  }

  return (
    <div className="app">
      {screen === 'welcome' && <Welcome onEnter={() => setScreen('gallery')} />}
      {screen === 'gallery' && (
        <Gallery
          visitedIds={results.map(r => r.patternId)}
          onStartAll={handleStartAll}
          onViewResults={results.length > 0 ? () => setScreen('results') : undefined}
        />
      )}
      {screen === 'exhibit' && (
        <ExhibitRoom
          exhibitIndex={currentExhibit}
          totalExhibits={10}
          onComplete={handleExhibitComplete}
          onExit={() => setScreen('gallery')}
        />
      )}
      {screen === 'results' && (
        <Results
          results={results}
          onRetry={handleRetry}
          onGallery={() => setScreen('gallery')}
        />
      )}
    </div>
  )
}
