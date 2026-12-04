import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import { SiteHeader } from '@sudoku/ui'

import { AboutPage } from './pages/about'
import { GamePage } from './pages/game'
import { HomePage } from './pages/home'
import { NotFoundPage } from './pages/not-found'
import { RulesPage } from './pages/rules'
import type { Difficulty } from './game/sudoku'

function GameRoute() {
  const { difficulty } = useParams()

  if (difficulty !== 'easy' && difficulty !== 'medium' && difficulty !== 'hard') {
    return <NotFoundPage />
  }

  const selectedDifficulty: Difficulty = difficulty

  return <GamePage key={selectedDifficulty} difficulty={selectedDifficulty} />
}

export function App() {
  return (
    <>
      <SiteHeader />
      <BrowserRouter
        future={{
          v7_relativeSplatPath: true,
          v7_startTransition: true
        }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/game/:difficulty" element={<GameRoute />} />
          <Route path="/rules" element={<RulesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
