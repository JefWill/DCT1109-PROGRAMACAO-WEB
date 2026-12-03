import { Aviso, Descricao } from './componentes'
import Detalhes from './detalhes/page'

export default function NovaRota() {
  return (
    <>
      <h1>Nova rota</h1>
      <Descricao />
      <Detalhes />
      <Aviso mensagem="Esta mensagem veio de uma prop." />
    </>
  )
}
