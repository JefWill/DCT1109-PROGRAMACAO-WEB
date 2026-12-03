export default function MovieTable({ resultado }) {
  if (!resultado) return null
  if (resultado.erro) return <p role="alert">{resultado.erro}</p>
  if (resultado.filmes.length === 0) return <p>Nenhum filme encontrado.</p>

  return (
    <table className="movie-table">
      <caption>Resultados da pesquisa</caption>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Ano</th>
        </tr>
      </thead>
      <tbody>
        {resultado.filmes.map((filme) => (
          <tr key={filme.imdbID}>
            <td>{filme.Title}</td>
            <td>{filme.Year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
