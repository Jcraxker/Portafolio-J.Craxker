import { useState, lazy, Suspense } from 'react'

import Preloader from './components/Preloader'
import './index.css'

const Desktop = lazy(() => import('./components/Desktop'))

function App() {
  const [showPreloader, setShowPreloader] = useState(true)

  return (
    <>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      <Suspense fallback={null}>
        <Desktop />
      </Suspense>
    </>
  )
}

export default App
