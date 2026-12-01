import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { AboutPage } from '../src/pages/about'
import { GamePage } from '../src/pages/game'
import { HomePage } from '../src/pages/home'
import { NotFoundPage } from '../src/pages/not-found'
import { RulesPage } from '../src/pages/rules'

describe('application pages', () => {
  it('renders the home page with a playable call to action', () => {
    const html = renderToStaticMarkup(
      createElement(MemoryRouter, null, createElement(HomePage))
    )

    expect(html).toContain('Судоку — логика в каждой клетке')
    expect(html).toContain('Начать игру')
    expect(html).toContain('href="/game/easy"')
  })

  it('renders the game board and instructions', () => {
    const html = renderToStaticMarkup(
      createElement(MemoryRouter, null, createElement(GamePage, { difficulty: 'hard' }))
    )

    expect(html).toContain('Сложная')
    expect(html).toContain('Игровое поле судоку 9 на 9')
    expect(html).toContain('Проверить решение')
  })

  it('includes complete Sudoku instructions and project information', () => {
    const rulesHtml = renderToStaticMarkup(createElement(RulesPage))
    const aboutHtml = renderToStaticMarkup(createElement(AboutPage))

    expect(rulesHtml).toContain('Строки')
    expect(rulesHtml).toContain('Столбцы')
    expect(rulesHtml).toContain('Блоки 3 × 3')
    expect(aboutHtml).toContain('Как устроена генерация')
    expect(aboutHtml).toContain('Технологии')
  })

  it('renders a not-found page with a home link', () => {
    const html = renderToStaticMarkup(
      createElement(MemoryRouter, null, createElement(NotFoundPage))
    )

    expect(html).toContain('Страница не найдена')
    expect(html).toContain('href="/"')
  })
})
