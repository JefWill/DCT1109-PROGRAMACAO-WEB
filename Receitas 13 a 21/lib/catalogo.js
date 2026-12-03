import 'server-only'
import { DatabaseSync } from 'node:sqlite'

const banco = new DatabaseSync(':memory:')
banco.exec(`
  CREATE TABLE filmes (
    imdbID TEXT PRIMARY KEY,
    Title TEXT NOT NULL,
    Year TEXT NOT NULL,
    Type TEXT NOT NULL,
    Director TEXT NOT NULL,
    Plot TEXT NOT NULL
  )
`)

const inserir = banco.prepare('INSERT INTO filmes VALUES (?, ?, ?, ?, ?, ?)')
inserir.run('tt0095801', 'Cinema Paradiso', '1988', 'movie', 'Giuseppe Tornatore', 'Um cineasta relembra sua infância e o cinema da cidade.')
inserir.run('tt0110912', 'Pulp Fiction', '1994', 'movie', 'Quentin Tarantino', 'Histórias de diferentes personagens se cruzam em Los Angeles.')
inserir.run('tt0133093', 'The Matrix', '1999', 'movie', 'Lana e Lilly Wachowski', 'Um programador descobre que seu mundo é uma simulação.')

inserir.run('tt4925292', 'Lady Bird', '2017', 'movie', 'Greta Gerwig', 'Uma estudante do último ano sonha em sair de Sacramento.')
inserir.run('tt2085059', 'Black Mirror', '2011', 'series', 'Vários diretores', 'Uma antologia sobre tecnologia e sociedade.')

export function buscarNoCatalogo(titulo, { y: ano = '', type: tipo = '' } = {}) {
  if (!titulo) return []
  const linhas = banco.prepare(
    `
      SELECT imdbID, Title, Year
      FROM filmes
      WHERE instr(lower(Title), lower(?)) > 0
        AND (? = '' OR Year = ?)
        AND (? = '' OR Type = ?)
      ORDER BY Title
    `,
  ).all(titulo, ano, ano, tipo, tipo)
  // A Server Action retorna objetos comuns, sem o protótipo especial das linhas SQLite.
  return linhas.map((filme) => ({ ...filme }))
}

export function filmeDoCatalogo(id) {
  return banco.prepare('SELECT * FROM filmes WHERE imdbID = ?').get(id)
}
