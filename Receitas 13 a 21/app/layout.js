export const metadata = {
  title: 'Receitas de Programação Web',
  description: 'Exercícios de Next.js da disciplina DCT1109',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
