'use server'

import { buscarFilmes } from '../../lib/filmes'

export async function searchMovies(formData) {
  const ano = formData.get('year')
  if (ano && !/^\d{4}$/.test(ano)) return { erro: 'Informe o ano com quatro dígitos.' }

  return buscarFilmes(formData.get('titleSearchKey'), { y: ano })
}
