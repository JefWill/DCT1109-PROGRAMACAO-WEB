import 'server-only'
import { buscarNaOmdb, consultarOmdb } from './omdb'

export async function buscarFilmes(titulo, filtros = {}) {
  const s = typeof titulo === 'string' ? titulo.trim() : ''
  if (!s) return { filmes: [] }
  if (!process.env.OMDB_API_KEY) return { erro: 'Configure OMDB_API_KEY no arquivo .env.local.' }

  return buscarNaOmdb(process.env.OMDB_API_KEY, { s, ...filtros })
}

export async function buscarFilmePorId(id) {
  if (!process.env.OMDB_API_KEY) return { erro: 'Configure OMDB_API_KEY no arquivo .env.local.' }

  try {
    const dados = await consultarOmdb(process.env.OMDB_API_KEY, { i: id }, { cache: 'force-cache' })
    if (dados.Response === 'True') return { filme: dados }
    if (['Incorrect IMDb ID.', 'Movie not found!'].includes(dados.Error)) return { filme: null }
    return { erro: 'A OMDb não conseguiu carregar este filme.' }
  } catch {
    return { erro: 'Não foi possível consultar a OMDb.' }
  }
}
