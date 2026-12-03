import SearchForm from './SearchForm'

export default function MoviesLayout({ children }) {
  return (
    <>
      <h1>Pesquisa de filmes no servidor</h1>
      {/* O formulário fica montado no layout quando só a pesquisa da página muda. */}
      <SearchForm />
      {children}
    </>
  )
}
