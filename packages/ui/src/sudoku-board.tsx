import { useRef } from 'react'

export type BoardGrid = readonly (readonly (number | null)[])[]

export interface SudokuBoardProps {
  puzzle: BoardGrid
  values: BoardGrid
  invalidCells: ReadonlySet<string>
  onChange: (row: number, column: number, value: number | null) => void
}

export function SudokuBoard({ puzzle, values, invalidCells, onChange }: SudokuBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={boardRef}
      className="sudoku-board"
      role="grid"
      aria-label="Игровое поле судоку 9 на 9"
    >
      {values.flatMap((cells, row) => cells.map((value, column) => {
        const index = row * 9 + column
        const isGiven = puzzle[row][column] !== null
        const invalid = invalidCells.has(`${row}-${column}`)
        const classNames = [
          'sudoku-cell',
          column === 2 || column === 5 ? 'box-right' : '',
          row === 2 || row === 5 ? 'box-bottom' : '',
          isGiven ? 'is-given' : '',
          invalid ? 'is-invalid' : ''
        ].filter(Boolean).join(' ')

        return (
          <input
            key={index}
            className={classNames}
            type="text"
            inputMode="numeric"
            maxLength={1}
            autoComplete="off"
            role="gridcell"
            aria-label={`Строка ${row + 1}, столбец ${column + 1}${isGiven ? ', исходная цифра' : ''}`}
            aria-invalid={invalid}
            data-cell-index={index}
            value={value ?? ''}
            readOnly={isGiven}
            onChange={(event) => {
              const digit = event.currentTarget.value.replace(/[^1-9]/g, '').slice(-1)
              onChange(row, column, digit === '' ? null : Number(digit))
            }}
            onKeyDown={(event) => {
              const offsets: Record<string, [number, number]> = {
                ArrowUp: [-1, 0],
                ArrowDown: [1, 0],
                ArrowLeft: [0, -1],
                ArrowRight: [0, 1]
              }
              const offset = offsets[event.key]
              if (!offset) return

              event.preventDefault()
              const nextRow = Math.max(0, Math.min(8, row + offset[0]))
              const nextColumn = Math.max(0, Math.min(8, column + offset[1]))
              boardRef.current
                ?.querySelector<HTMLInputElement>(`[data-cell-index="${nextRow * 9 + nextColumn}"]`)
                ?.focus()
            }}
          />
        )
      }))}
    </div>
  )
}
