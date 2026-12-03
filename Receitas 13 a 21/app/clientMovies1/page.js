'use client'

import { useState } from 'react'
import MovieTable from '../components/MovieTable'
import { buscarNaOmdb } from '../../lib/omdb'

function MovieForm({ pesquisar, pesquisando }) {
  const [titulo, setTitulo] = useState('')

  return (
    <form className="movie-form" onSubmit={(evento) => evento.preventDefault()}>
      <label>
        Título
        <input
          name="titulo"
          type="search"
          value={titulo}
          onChange={(evento) => setTitulo(evento.target.value)}
          required
        />
      </label>
      <label>
        Chave de teste da OMDb
        <input name="chave" type="password" autoComplete="off" required />
      </label>
      <button type="button" disabled={pesquisando} onClick={(evento) => pesquisar(evento.currentTarget.form)}>
        {pesquisando ? 'Pesquisando…' : 'Pesquisar'}
      </button>
    </form>
  )
}

export default function Home() {
  const [resultado, setResultado] = useState(null)
  const [pesquisando, setPesquisando] = useState(false)

  async function pesquisar(formulario) {
    if (!formulario.reportValidity()) return
    const dados = new FormData(formulario)
    const chave = dados.get('chave').trim()
    const titulo = dados.get('titulo').trim()
    setPesquisando(true)
    const resposta = await buscarNaOmdb(chave, { s: titulo })
    setResultado(resposta)
    setPesquisando(false)
  }

  return (
    <>
      <h1>Pesquisa de filmes no navegador</h1>
      <MovieForm pesquisar={pesquisar} pesquisando={pesquisando} />
      <MovieTable resultado={resultado} />
    </>
  )
}
