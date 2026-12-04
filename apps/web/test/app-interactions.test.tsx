import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { App } from '../src/app'
import { GamePage } from '../src/pages/game'
import type { Grid } from '../src/game/sudoku'
import { generatePuzzle, isValidEntry } from '../src/game/sudoku'

vi.mock('../src/game/sudoku', () => ({
  generatePuzzle: vi.fn(),
  isValidEntry: vi.fn()
}))

const solution: Grid = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9]
]

function createPuzzle() {
  const puzzle = solution.map((row) => [...row])
  puzzle[0][0] = null
  puzzle[0][1] = null
  return { puzzle, solution: solution.map((row) => [...row]) }
}

function renderAppAt(path: string) {
  window.history.replaceState(null, '', path)
  return render(<App />)
}

function renderGame() {
  return render(
    <MemoryRouter
      future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true
      }}
    >
      <GamePage difficulty="easy" />
    </MemoryRouter>
  )
}

function enterCellValue(row: number, column: number, value: string) {
  const cell = screen.getByRole('gridcell', {
    name: `Строка ${row}, столбец ${column}`
  })
  fireEvent.change(cell, { target: { value } })
}

beforeEach(() => {
  vi.mocked(generatePuzzle).mockReset().mockImplementation(createPuzzle)
  vi.mocked(isValidEntry).mockReset().mockImplementation((_grid, _row, _column, value) => value !== 1)
})

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
})

describe('application routes and game interactions', () => {
  it.each([
    ['/game/medium', 'medium'],
    ['/game/hard', 'hard']
  ])('opens %s at the expected difficulty', (path, difficulty) => {
    renderAppAt(path)

    expect(screen.getByRole('combobox', { name: 'Сложность' })).toHaveProperty('value', difficulty)
  })

  it('renders the not-found page for an unsupported game difficulty', () => {
    renderAppAt('/game/unknown')

    expect(screen.getByText('Страница не найдена')).toBeTruthy()
  })

  it('renders the not-found page for unknown routes', () => {
    renderAppAt('/unknown')

    expect(screen.getByText('Страница не найдена')).toBeTruthy()
  })

  it('reports an incomplete game and starts a fresh puzzle', () => {
    renderGame()
    fireEvent.click(screen.getByRole('button', { name: 'Проверить решение' }))

    expect(screen.getByText('Заполните все пустые клетки, чтобы проверить решение.')).toBeTruthy()

    enterCellValue(1, 1, '5')
    fireEvent.click(screen.getByRole('button', { name: 'Новая игра' }))

    expect(screen.getByRole('gridcell', { name: 'Строка 1, столбец 1' })).toHaveProperty('value', '')
    expect(screen.getByText('Заполните пустые клетки и проверьте решение.')).toBeTruthy()
    expect(generatePuzzle).toHaveBeenCalledTimes(2)
  })

  it('accepts a correct solution', () => {
    renderGame()
    enterCellValue(1, 1, '5')
    enterCellValue(1, 2, '3')
    fireEvent.click(screen.getByRole('button', { name: 'Проверить решение' }))

    expect(screen.getByText('Отлично! Судоку решено.')).toBeTruthy()
    expect(screen.getByText('Отлично! Судоку решено.').className).toContain('is-success')
  })

  it('marks conflicting entries and reports an incorrect solution', () => {
    renderGame()
    enterCellValue(1, 1, '1')
    enterCellValue(1, 2, '2')
    fireEvent.click(screen.getByRole('button', { name: 'Проверить решение' }))

    expect(screen.getByText('Есть ошибки. Неверные значения отмечены на поле.')).toBeTruthy()
    expect(screen.getByRole('gridcell', { name: 'Строка 1, столбец 1' }).getAttribute('aria-invalid'))
      .toBe('true')
    expect(screen.getByRole('gridcell', { name: 'Строка 1, столбец 2' }).getAttribute('aria-invalid'))
      .toBe('true')
  })

  it('navigates to the selected difficulty', () => {
    renderAppAt('/game/easy')
    fireEvent.change(screen.getByRole('combobox', { name: 'Сложность' }), {
      target: { value: 'hard' }
    })

    expect(screen.getByRole('combobox', { name: 'Сложность' })).toHaveProperty('value', 'hard')
  })
})
