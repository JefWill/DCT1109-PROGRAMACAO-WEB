'use client'

import { useState } from 'react'
import MovieTable from '../components/MovieTable'
import { buscarNaOmdb } from '../../lib/omdb'

function MovieForm({ pesquisar }) {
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
      <button type="button" onClick={(evento) => pesquisar(evento.currentTarget.form)}>
        Pesquisar
      </button>
    </form>
  )
}

export default function Home() {
  const [resultado, setResultado] = useState(null)

  async function pesquisar(formulario) {
    if (!formulario.reportValidity()) return
    const dados = new FormData(formulario)
    const chave = dados.get('chave').trim()
    const titulo = dados.get('titulo').trim()
    setResultado(await buscarNaOmdb(chave, { s: titulo }))
  }

  return (
    <>
      <h1>Pesquisa de filmes no navegador</h1>
      <MovieForm pesquisar={pesquisar} />
      <MovieTable resultado={resultado} />
    </>
  )
}
