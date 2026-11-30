import Square from './Square'

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
    [0, 4, 8], [2, 4, 6],             // diagonais
  ]
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] }
    }
  }
  return null
}

function Board({ xIsNext, squares, onPlay }) {
  const result = calculateWinner(squares)
  const winningLine = result ? result.line : []

  let status
  if (result) {
    status = `Vencedor: ${result.winner} 🎉`
  } else if (squares.every(Boolean)) {
    status = 'Empate! 🤝'
  } else {
    status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`
  }

  function handleClick(i) {
    if (squares[i] || result) return
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    onPlay(nextSquares)
  }

  function renderSquare(i) {
    return (
      <Square
        key={i}
        value={squares[i]}
        onSquareClick={() => handleClick(i)}
        isWinning={winningLine.includes(i)}
      />
    )
  }

  return (
    <div>
      <div className="status">{status}</div>
      <div className="board-row">{[0, 1, 2].map(renderSquare)}</div>
      <div className="board-row">{[3, 4, 5].map(renderSquare)}</div>
      <div className="board-row">{[6, 7, 8].map(renderSquare)}</div>
    </div>
  )
}

export default Board
