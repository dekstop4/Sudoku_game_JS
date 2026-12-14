import { Button, Card, PageLayout } from '@sudoku/ui'

export function NotFoundPage() {
  return (
    <PageLayout className="content-page">
      <Card
        title="Страница не найдена"
        description="Такого раздела нет. Вернитесь на главную или начните новую игру."
      >
        <Button href="/" variant="secondary">На главную</Button>
      </Card>
    </PageLayout>
  )
}
