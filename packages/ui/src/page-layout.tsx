import type { ReactNode } from 'react'

export interface PageLayoutProps {
  children: ReactNode
  className?: string
}

export function PageLayout({ children, className = '' }: PageLayoutProps) {
  return <main className={`page ${className}`.trim()}>{children}</main>
}
