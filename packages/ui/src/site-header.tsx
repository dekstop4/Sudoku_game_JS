const navigation = [
  { label: 'Главная', to: '/' },
  { label: 'Играть', to: '/game/easy' },
  { label: 'Правила', to: '/rules' },
  { label: 'О проекте', to: '/about' }
]

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Судоку — на главную">
          <span className="brand-mark" aria-hidden="true">9</span>
          <span>Судоку</span>
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          {navigation.map(({ label, to }) => (
            <a key={to} href={to}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
