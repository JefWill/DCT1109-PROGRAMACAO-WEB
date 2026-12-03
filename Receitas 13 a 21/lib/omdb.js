export async function consultarOmdb(chave, parametros, opcoes) {
  const url = new URL('https://www.omdbapi.com/')
  url.searchParams.set('apikey', chave)
  for (const [nome, valor] of Object.entries(parametros)) {
    if (valor) url.searchParams.set(nome, valor)
  }

  const resposta = await fetch(url, opcoes)
  if (!resposta.ok) throw new Error('A OMDb está indisponível.')
  return resposta.json()
}

export async function buscarNaOmdb(chave, parametros) {
  if (!chave) return { erro: 'Informe uma chave da OMDb para pesquisar.' }

  try {
    const dados = await consultarOmdb(chave, parametros)
    if (dados.Response === 'True') return { filmes: dados.Search ?? [] }
    if (dados.Error === 'Movie not found!') return { filmes: [] }
    if (dados.Error === 'Too many results.') return { erro: 'Refine a pesquisa para obter menos resultados.' }
    if (dados.Error === 'Invalid API key!') return { erro: 'A chave da OMDb é inválida.' }
    return { erro: 'A OMDb não conseguiu concluir a pesquisa.' }
  } catch {
    return { erro: 'Não foi possível consultar a OMDb.' }
  }
}
