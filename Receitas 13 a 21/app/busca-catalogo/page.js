import SearchClient from '../components/SearchClient'

export default function BuscaCatalogo() {
  return <SearchClient titulo="Pesquisa no catálogo local" endpoint="/api/catalogo" />
}
