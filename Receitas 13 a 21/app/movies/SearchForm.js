export default function SearchForm() {
  return (
    <form action="/movies" className="movie-form">
      <label>
        Título
        <input name="titleSearchKey" type="search" required />
      </label>
      <label>
        Ano
        <input name="year" type="text" inputMode="numeric" pattern="[0-9]{4}" />
      </label>
      <button type="submit">Pesquisar</button>
    </form>
  )
}
