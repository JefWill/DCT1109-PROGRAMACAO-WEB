import { notFound } from 'next/navigation'
import { filmeDoCatalogo } from '../../../lib/catalogo'
import { buscarFilmePorId, buscarFilmes } from '../../../lib/filmes'

export async function generateStaticParams() {
  const { filmes = [] } = await buscarFilmes('lady', { type: 'movie' })
  // Uma amostra pequena deixa visível no build quais páginas foram geradas.
  return filmes.slice(0, 3).map((filme) => ({ id: filme.imdbID }))
}

export default async function Movie({ params }) {
  const { id } = await params
  if (!/^tt\d+$/.test(id)) notFound()

  const local = filmeDoCatalogo(id)
  const resultado = local ? { filme: local } : await buscarFilmePorId(id)
  if (resultado.erro) return <p role="alert">{resultado.erro}</p>
  const { filme } = resultado
  if (!filme) notFound()

  return (
    <article>
      <h1>{filme.Title} ({filme.Year})</h1>
      <p>Direção: {filme.Director}</p>
      <p>{filme.Plot}</p>
    </article>
  )
}
