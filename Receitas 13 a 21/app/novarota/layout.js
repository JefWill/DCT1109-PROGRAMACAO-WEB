import Link from 'next/link'

export default function NovaRotaLayout({ children }) {
  return (
    <section>
      <nav aria-label="Menu da nova rota">
        <Link href="/novarota">Nova rota</Link>
        {' · '}
        <Link href="/novarota/detalhes">Detalhes</Link>
      </nav>
      {children}
    </section>
  )
}
