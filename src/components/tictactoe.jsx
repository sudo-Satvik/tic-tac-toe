import useTicTacToe from "../hooks/useTicTacToe";

const TicTacToe = () => {
  const {
    board,
    handleCellClick,
    calculateWinner,
    resetGame,
    getStatusMessage,
  } = useTicTacToe();
  return (
    <div className="flex flex-col gap-5 items-center">
      <h1 className="text-2xl font-bold">Tic Tac Toe v1</h1>

      {/* Top Bar */}
      <div className="flex justify-between items-center w-75">
        <div className="text-lg">{getStatusMessage()}</div>
        <button
          className="bg-zinc-800 text-white px-4 py-2 rounded cursor-pointer hover:bg-zinc-800/70 transition-all duration-400"
          onClick={resetGame}
        >
          Reset
        </button>
      </div>

      {/* Board */}
      <div className="grid grid-cols-3">
        {board.map((cell, index) => (
          <button
            className={`bg-zinc-600 border-2 border-black w-25 h-25 flex justify-center items-center text-4xl`}
            onClick={() => handleCellClick(index)}
            key={index}
            disabled={cell !== null}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TicTacToe;
