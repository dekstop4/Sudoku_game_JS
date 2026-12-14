import {
  Button,
  Card,
  FeatureList,
  PageLayout
} from '@sudoku/ui'

export function HomePage() {
  return (
    <PageLayout className="home-page">
      <Card
        className="hero-card"
        title="Судоку — логика в каждой клетке"
        description="Тренируйте внимание и решайте новые головоломки без регистрации и рекламы."
      >
        <FeatureList items={[
          'Каждая головоломка имеет единственное решение',
          'Три уровня сложности — от лёгкого до сложного',
          'Управление мышью и клавиатурой'
        ]} />
        <Button href="/game/easy">Начать игру</Button>
      </Card>

      <section className="intro-section">
        <h2>Как играть</h2>
        <p>
          Заполните пустые клетки цифрами от 1 до 9. Цифры не должны повторяться
          в одной строке, колонке или квадрате 3 × 3.
        </p>
        <div className="difficulty-cards">
          <Card title="Лёгкая" description="Подходит для знакомства с Судоку и разминки." />
          <Card title="Средняя" description="Больше пустых клеток — больше логических шагов." />
          <Card title="Сложная" description="Меньше подсказок и вызов для опытных игроков." />
        </div>
      </section>
    </PageLayout>
  )
}
