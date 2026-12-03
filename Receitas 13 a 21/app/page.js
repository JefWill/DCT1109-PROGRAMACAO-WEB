import { Apresentacao, Saudacao } from './componentes'

export default function Home() {
  return (
    <main>
      <div>Menu principal</div>
      <h1>Receitas de Programação Web</h1>
      <Apresentacao />
      <Saudacao />
    </main>
  )
}
