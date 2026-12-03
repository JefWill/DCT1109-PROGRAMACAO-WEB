import Link from 'next/link'
import './globals.css'

export const metadata = {
  title: 'Receitas de Programação Web',
  description: 'Exercícios de Next.js da disciplina DCT1109',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <nav aria-label="Menu principal">
          <ul>
            <li><Link href="/">Início</Link></li>
            <li><Link href="/rota1">Primeira rota</Link></li>
            <li><Link href="/rota2">Segunda rota</Link></li>
            <li><Link href="/novarota">Nova rota</Link></li>
            <li><Link href="/movies-servidor">Busca no servidor</Link></li>
            <li><Link href="/movies">Formulário de pesquisa</Link></li>
            <li><Link href="/clientMovies1">Busca no navegador</Link></li>
            <li><Link href="/clientMovies2">Busca pela API</Link></li>
            <li><Link href="/busca-catalogo">Catálogo local</Link></li>
            <li><Link href="/clientMovies3">Busca com Server Action</Link></li>
          </ul>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}
