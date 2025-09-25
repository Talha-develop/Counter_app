import Button from "./Button";
import useCounter from "./CounterHook";

function App() {
  const { count, increment, decrement, reset } = useCounter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-700">
      <h1 className="text-4xl font-bold mb-4 text-amber-50">Counter App</h1>
      <div className="flex items-center gap-4">
        <Button
          text="Decrement"
          handleClick={decrement}
          disabled={count === 0}
        />
        <span className="text-2xl font-semibold bg-blue-400 py-1 px-3 rounded-2xl">
          {count}
        </span>
        <Button text="Increment" handleClick={increment} />
      </div>
      <Button text="Reset" handleClick={reset} />
    </div>
  );
}

export default App;
