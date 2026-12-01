import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Button,
  Card,
  DifficultySelector,
  PageLayout,
  SudokuBoard
} from '@sudoku/ui'
import { generatePuzzle, isValidEntry } from '../game/sudoku'

import type { Difficulty, Grid } from '../game/sudoku'

type GameResult = 'idle' | 'incomplete' | 'incorrect' | 'solved'

function copyGrid(grid: Grid): Grid {
  return grid.map((row) => [...row])
}

export interface GamePageProps {
  difficulty: Difficulty
}

export function GamePage({ difficulty }: GamePageProps) {
  const navigate = useNavigate()
  const [game, setGame] = useState(() => generatePuzzle(difficulty))
  const { puzzle, solution } = game
  const [values, setValues] = useState<Grid>(() => copyGrid(game.puzzle))
  const [result, setResult] = useState<GameResult>('idle')

  const startNewGame = (): void => {
    const nextGame = generatePuzzle(difficulty)
    setGame(nextGame)
    setValues(copyGrid(nextGame.puzzle))
    setResult('idle')
  }

  const invalidCells = useMemo(() => {
    const invalid = new Set<string>()
    values.forEach((row, rowIndex) => {
      row.forEach((value, columnIndex) => {
        if (value !== null && !isValidEntry(values, rowIndex, columnIndex, value)) {
          invalid.add(`${rowIndex}-${columnIndex}`)
        }
        if (result === 'incorrect' && value !== null && value !== solution[rowIndex][columnIndex]) {
          invalid.add(`${rowIndex}-${columnIndex}`)
        }
      })
    })
    return invalid
  }, [result, solution, values])

  const handleCellChange = (row: number, column: number, value: number | null): void => {
    setValues((current) => {
      const next = copyGrid(current)
      next[row][column] = value
      return next
    })
    setResult('idle')
  }

  const checkSolution = (): void => {
    if (values.some((row) => row.some((value) => value === null))) {
      setResult('incomplete')
      return
    }

    const solved = values.every((row, rowIndex) =>
      row.every((value, columnIndex) => value === solution[rowIndex][columnIndex])
    )
    setResult(solved ? 'solved' : 'incorrect')
  }

  const statusMessages: Record<GameResult, string> = {
    idle: 'Заполните пустые клетки и проверьте решение.',
    incomplete: 'Заполните все пустые клетки, чтобы проверить решение.',
    incorrect: 'Есть ошибки. Неверные значения отмечены на поле.',
    solved: 'Отлично! Судоку решено.'
  }

  return (
    <PageLayout className="game-page">
      <Card
        className="game-card"
        title="Ваша головоломка"
        description="Заполните пустые клетки цифрами от 1 до 9. В каждой строке, колонке и блоке цифры не повторяются."
      >
        <DifficultySelector
          value={difficulty}
          onChange={(nextDifficulty) => navigate(`/game/${nextDifficulty}`)}
        />
        <SudokuBoard
          puzzle={puzzle}
          values={values}
          invalidCells={invalidCells}
          onChange={handleCellChange}
        />
        <div className="game-actions">
          <Button
            variant="secondary"
            onClick={() => startNewGame()}
          >
            Новая игра
          </Button>
          <Button onClick={checkSolution}>Проверить решение</Button>
        </div>
        <p className={`game-result${result === 'solved' ? ' is-success' : ''}`} aria-live="polite">
          {statusMessages[result]}
        </p>
        <p className="keyboard-help">
          Клавиатура: цифры 1–9 для ввода, стрелки для перехода между клетками.
        </p>
      </Card>
    </PageLayout>
  )
}
