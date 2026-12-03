'use client'

import { useState } from 'react'
import MovieTable from './MovieTable'

export default function SearchClient({ titulo, endpoint, pesquisar, comAno = false }) {
  const [resultado, setResultado] = useState(null)
  const [pesquisando, setPesquisando] = useState(false)

  async function enviar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.currentTarget)
    const termo = dados.get('titleSearchKey').trim()
    if (!termo) {
      setResultado({ erro: 'Informe o título do filme.' })
      return
    }

    setPesquisando(true)
    try {
      if (pesquisar) {
        setResultado(await pesquisar(dados))
      } else {
        const parametros = new URLSearchParams({ titleSearchKey: termo })
        const resposta = await fetch(endpoint + '?' + parametros)
        setResultado(await resposta.json())
      }
    } catch {
      setResultado({ erro: 'Não foi possível concluir a pesquisa.' })
    } finally {
      setPesquisando(false)
    }
  }

  return (
    <>
      <h1>{titulo}</h1>
      <form className="movie-form" onSubmit={enviar}>
        <label>
          Título
          <input name="titleSearchKey" type="search" required />
        </label>
        {comAno && (
          <label>
            Ano
            <input name="year" inputMode="numeric" pattern="[0-9]{4}" />
          </label>
        )}
        <button type="submit" disabled={pesquisando}>
          {pesquisando ? 'Pesquisando…' : 'Pesquisar'}
        </button>
      </form>
      <MovieTable resultado={resultado} />
    </>
  )
}
