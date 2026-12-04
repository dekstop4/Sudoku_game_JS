import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import {
  Button,
  Card,
  DifficultySelector,
  FeatureList,
  PageLayout,
  SiteHeader,
  SudokuBoard
} from '../src/index'

describe('shared React UI components', () => {
  it('renders button variants and disabled state', () => {
    const primary = renderToStaticMarkup(createElement(Button, { children: 'Play' }))
    const disabled = renderToStaticMarkup(
      createElement(Button, { children: 'Check', variant: 'secondary', disabled: true })
    )

    expect(primary).toContain('button--primary')
    expect(primary).toContain('Play')
    expect(disabled).toContain('button--secondary')
    expect(disabled).toContain('disabled=""')
  })

  it('renders internal navigation as an anchor', () => {
    const html = renderToStaticMarkup(
      createElement(Button, { href: '/game/easy', children: 'Start' })
    )

    expect(html).toContain('href="/game/easy"')
    expect(html).toContain('Start')
  })

  it('renders card content and optional description', () => {
    const withDescription = renderToStaticMarkup(
      createElement(Card, { title: 'Rules', description: 'Fill the grid.', children: 'More details' })
    )
    const withoutDescription = renderToStaticMarkup(createElement(Card, { title: 'About' }))

    expect(withDescription).toContain('Rules')
    expect(withDescription).toContain('Fill the grid.')
    expect(withDescription).toContain('More details')
    expect(withoutDescription).not.toContain('<p>')
  })

  it('renders page layout and feature list items', () => {
    const html = renderToStaticMarkup(
      createElement(PageLayout, {
        className: 'game-page',
        children: createElement(FeatureList, { items: ['One', 'Two'] })
      })
    )

    expect(html).toContain('class="page game-page"')
    expect(html).toContain('<li>One</li>')
    expect(html).toContain('<li>Two</li>')
  })

  it('renders site navigation links', () => {
    const html = renderToStaticMarkup(
      createElement(SiteHeader)
    )

    expect(html).toContain('Основная навигация')
    expect(html).toContain('href="/rules"')
    expect(html).toContain('О проекте')
  })

  it('renders a difficulty selector with the selected level', () => {
    const html = renderToStaticMarkup(
      createElement(DifficultySelector, { value: 'hard', onChange: () => undefined })
    )

    expect(html).toContain('Сложность')
    expect(html).toContain('<option value="hard" selected="">Сложная</option>')
  })

  it('renders all cells and marks immutable clues', () => {
    const puzzle = Array.from({ length: 9 }, () => Array<number | null>(9).fill(null))
    const values = puzzle.map((row) => [...row])
    puzzle[0][0] = 4
    values[0][0] = 4
    const html = renderToStaticMarkup(
      createElement(SudokuBoard, {
        puzzle,
        values,
        invalidCells: new Set(['0-1']),
        onChange: () => undefined
      })
    )

    expect(html.match(/class="sudoku-cell/g)).toHaveLength(81)
    expect(html).toContain('readOnly=""')
    expect(html).toContain('aria-invalid="true"')
  })
})
