import 'server-only'
import { buscarNoCatalogo } from './catalogo'
import { buscarNaOmdb, consultarOmdb } from './omdb'

export async function buscarFilmes(titulo, filtros = {}) {
  const s = typeof titulo === 'string' ? titulo.trim() : ''
  if (!s) return { filmes: [] }
  // A versão pública permite testar as rotas usando o catálogo local sem uma chave externa.
  if (!process.env.OMDB_API_KEY) {
    const y = typeof filtros.y === 'string' ? filtros.y : ''
    const type = typeof filtros.type === 'string' ? filtros.type : ''
    return { filmes: buscarNoCatalogo(s, { y, type }), demonstracao: true }
  }

  return buscarNaOmdb(process.env.OMDB_API_KEY, { s, ...filtros })
}

export async function buscarFilmePorId(id) {
  if (!process.env.OMDB_API_KEY) return { filme: null }

  try {
    const dados = await consultarOmdb(process.env.OMDB_API_KEY, { i: id }, { cache: 'force-cache' })
    if (dados.Response === 'True') return { filme: dados }
    if (['Incorrect IMDb ID.', 'Movie not found!'].includes(dados.Error)) return { filme: null }
    return { erro: 'A OMDb não conseguiu carregar este filme.' }
  } catch {
    return { erro: 'Não foi possível consultar a OMDb.' }
  }
}
