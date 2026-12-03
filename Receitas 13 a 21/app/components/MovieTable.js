import Link from 'next/link'

export default function MovieTable({ resultado }) {
  if (!resultado) return null
  if (resultado.erro) return <p role="alert">{resultado.erro}</p>
  if (resultado.filmes.length === 0) {
    return <p>{resultado.demonstracao ? 'Nenhum filme no catálogo de demonstração.' : 'Nenhum filme encontrado.'}</p>
  }

  return (
    <table className="movie-table">
      <caption>{resultado.demonstracao ? 'Resultados do catálogo de demonstração' : 'Resultados da pesquisa'}</caption>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Ano</th>
          <th scope="col">Pôster</th>
        </tr>
      </thead>
      <tbody>
        {resultado.filmes.map((filme) => (
          <tr key={filme.imdbID}>
            <td><Link href={`/movie/${filme.imdbID}`}>{filme.Title}</Link></td>
            <td>{filme.Year}</td>
            <td>
              {filme.Poster?.startsWith('https://')
                ? <img src={filme.Poster} alt={'Pôster de ' + filme.Title} width="60" loading="lazy" />
                : 'Sem pôster'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
