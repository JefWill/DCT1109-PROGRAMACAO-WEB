import 'server-only'
import { buscarNaOmdb } from './omdb'

export async function buscarFilmes(titulo, filtros = {}) {
  const s = typeof titulo === 'string' ? titulo.trim() : ''
  if (!s) return { filmes: [] }
  if (!process.env.OMDB_API_KEY) return { erro: 'Configure OMDB_API_KEY no arquivo .env.local.' }

  return buscarNaOmdb(process.env.OMDB_API_KEY, { s, ...filtros })
}
