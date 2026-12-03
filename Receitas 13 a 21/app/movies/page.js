import MovieTable from '../components/MovieTable'
import { buscarFilmes } from '../../lib/filmes'

export default async function Movies({ searchParams }) {
  const { titleSearchKey = 'lady', year, type } = await searchParams
  const resultado = await buscarFilmes(titleSearchKey, { y: year, type })

  return <MovieTable resultado={resultado} />
}
