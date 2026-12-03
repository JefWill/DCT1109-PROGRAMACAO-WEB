import { buscarFilmes } from '../../../lib/filmes'

export async function GET(requisicao) {
  const titulo = requisicao.nextUrl.searchParams.get('titleSearchKey')
  const resultado = await buscarFilmes(titulo)
  return Response.json(resultado, { status: resultado.erro ? 502 : 200 })
}
