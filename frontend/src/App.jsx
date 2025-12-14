const TURNS = {
  X: 'X',
  O: 'O'
}

const board = Array(9).fill(null)


  return (
    <div className="square">
      {children}
    </div>
  )


function App() {

  return (
    <main className="board">
      <h1>Tic Tac Toe</h1>
      <section className="game">
        {
          board.map((_, index) => {

          })
        }
      </section>
    </main>  
    )
   
}

export default App
