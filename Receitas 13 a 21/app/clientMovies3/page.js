import { searchMovies } from '../actions/movieActions'
import SearchClient from '../components/SearchClient'

export default function ClientMovies3() {
  return <SearchClient titulo="Pesquisa com Server Action" pesquisar={searchMovies} comAno />
}
