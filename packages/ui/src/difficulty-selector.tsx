export type SudokuDifficulty = 'easy' | 'medium' | 'hard'

export interface DifficultySelectorProps {
  value: SudokuDifficulty
  onChange: (difficulty: SudokuDifficulty) => void
}

const labels: Record<SudokuDifficulty, string> = {
  easy: 'Лёгкая',
  medium: 'Средняя',
  hard: 'Сложная'
}

export function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  return (
    <div className="game-toolbar">
      <label className="difficulty-label" htmlFor="difficulty">Сложность</label>
      <select
        id="difficulty"
        className="difficulty-select"
        value={value}
        onChange={(event) => {
          const nextValue = event.currentTarget.value
          if (nextValue === 'easy' || nextValue === 'medium' || nextValue === 'hard') {
            onChange(nextValue)
          }
        }}
      >
        {Object.entries(labels).map(([difficulty, label]) => (
          <option key={difficulty} value={difficulty}>{label}</option>
        ))}
      </select>
    </div>
  )
}
