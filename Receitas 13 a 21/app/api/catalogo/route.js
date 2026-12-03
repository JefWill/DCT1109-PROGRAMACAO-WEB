import { buscarNoCatalogo } from '../../../lib/catalogo'

export async function GET(requisicao) {
  const titulo = requisicao.nextUrl.searchParams.get('titleSearchKey')?.trim()
  return Response.json({ filmes: buscarNoCatalogo(titulo) })
}
