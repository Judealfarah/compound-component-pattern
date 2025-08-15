import Counter from "./Counter";
import "./index.css";

export default function App() {
  return (
    <div>
      <h1>Compound Component Pattern</h1>
      <Counter>
        <Counter.Decrease icon="-" />
        <Counter.Count />
        <Counter.Increase icon="+" />
        <Counter.Label>Counter</Counter.Label>
      </Counter>
    </div>
  );
}
