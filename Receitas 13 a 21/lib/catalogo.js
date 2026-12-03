import 'server-only'
import { DatabaseSync } from 'node:sqlite'

const banco = new DatabaseSync(':memory:')
banco.exec(`
  CREATE TABLE filmes (
    imdbID TEXT PRIMARY KEY,
    Title TEXT NOT NULL,
    Year TEXT NOT NULL,
    Director TEXT NOT NULL,
    Plot TEXT NOT NULL
  )
`)

const inserir = banco.prepare('INSERT INTO filmes VALUES (?, ?, ?, ?, ?)')
inserir.run('tt0095801', 'Cinema Paradiso', '1988', 'Giuseppe Tornatore', 'Um cineasta relembra sua infância e o cinema da cidade.')
inserir.run('tt0110912', 'Pulp Fiction', '1994', 'Quentin Tarantino', 'Histórias de diferentes personagens se cruzam em Los Angeles.')
inserir.run('tt0133093', 'The Matrix', '1999', 'Lana e Lilly Wachowski', 'Um programador descobre que seu mundo é uma simulação.')

export function buscarNoCatalogo(titulo) {
  if (!titulo) return []
  return banco.prepare(
    'SELECT imdbID, Title, Year FROM filmes WHERE instr(lower(Title), lower(?)) > 0 ORDER BY Title',
  ).all(titulo)
}

export function filmeDoCatalogo(id) {
  return banco.prepare('SELECT * FROM filmes WHERE imdbID = ?').get(id)
}
