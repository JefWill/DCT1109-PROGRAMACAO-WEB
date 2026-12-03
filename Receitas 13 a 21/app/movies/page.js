import MovieTable from '../components/MovieTable'
import SearchForm from './SearchForm'
import { buscarFilmes } from '../../lib/filmes'

export default async function Movies({ searchParams }) {
  const { titleSearchKey = 'lady', year, type } = await searchParams
  const resultado = await buscarFilmes(titleSearchKey, { y: year, type })

  return (
    <>
      <h1>Pesquisa de filmes no servidor</h1>
      <SearchForm />
      <MovieTable resultado={resultado} />
    </>
  )
}
