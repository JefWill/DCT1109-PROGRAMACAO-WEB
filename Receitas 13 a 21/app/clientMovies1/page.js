'use client'

import { memo, useCallback, useState } from 'react'
import { useFormStatus } from 'react-dom'
import MovieTable from '../components/MovieTable'
import { buscarNaOmdb } from '../../lib/omdb'

function BotaoPesquisar() {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Pesquisando…' : 'Pesquisar'}
    </button>
  )
}

// A lista muda em Home; o formulário recebe sempre a mesma função de envio.
const MovieForm = memo(function MovieForm({ pesquisar }) {
  const [titulo, setTitulo] = useState('')
  const [chave, setChave] = useState('')

  return (
    <form className="movie-form" action={pesquisar}>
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
        Chave de teste da OMDb (opcional)
        <input
          name="chave"
          type="password"
          autoComplete="off"
          value={chave}
          onChange={(evento) => setChave(evento.target.value)}
        />
      </label>
      <BotaoPesquisar />
    </form>
  )
})

export default function Home() {
  const [resultado, setResultado] = useState(null)
  const pesquisar = useCallback(async (dados) => {
    const chave = dados.get('chave').trim()
    const titulo = dados.get('titulo').trim()
    if (!titulo) {
      setResultado({ erro: 'Informe o título do filme.' })
      return
    }
    if (chave) {
      setResultado(await buscarNaOmdb(chave, { s: titulo }))
      return
    }

    try {
      const parametros = new URLSearchParams({ titleSearchKey: titulo })
      const resposta = await fetch('/api/catalogo?' + parametros)
      if (!resposta.ok) throw new Error()
      setResultado({ ...await resposta.json(), demonstracao: true })
    } catch {
      setResultado({ erro: 'Não foi possível consultar o catálogo de demonstração.' })
    }
  }, [])

  return (
    <>
      <h1>Pesquisa de filmes no navegador</h1>
      <p>Informe uma chave de teste para consultar a OMDb diretamente pelo navegador. Com o campo vazio, a busca usa o catálogo de demonstração.</p>
      <MovieForm pesquisar={pesquisar} />
      <MovieTable resultado={resultado} />
    </>
  )
}
