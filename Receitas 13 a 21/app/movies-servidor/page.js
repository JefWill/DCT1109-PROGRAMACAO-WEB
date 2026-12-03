import Movies from '../movies/page'

export default function MoviesServidor({ searchParams }) {
  return (
    <>
      <h1>Pesquisa de filmes no servidor</h1>
      <Movies searchParams={searchParams} />
    </>
  )
}
