'use client'

import { useRouter } from 'next/navigation'

export default function SearchForm() {
  const router = useRouter()

  function pesquisar(evento) {
    evento.preventDefault()
    const parametros = new URLSearchParams(new FormData(evento.currentTarget))
    router.push('/movies?' + parametros.toString())
  }

  return (
    <form action="/movies" onSubmit={pesquisar} className="movie-form">
      <label>
        Título
        <input name="titleSearchKey" type="search" required />
      </label>
      <label>
        Ano
        <input name="year" type="text" inputMode="numeric" pattern="[0-9]{4}" />
      </label>
      <button type="submit">Pesquisar</button>
    </form>
  )
}
