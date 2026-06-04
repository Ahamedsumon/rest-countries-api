import { Suspense, useState } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";
import Counter from "./components/Counter/Counter";
const countriesPromise = fetch(
  "https://openapi.programming-hero.com/api/all",
).then((res) => res.json());
function App() {
  const [count, setCount] = useState(0);
  const handleCount = () => {
    setCount(count + 1);
  };
  return (
    <>
      <Counter count={count} onclick={handleCount}></Counter>
      <Counter count={count} onclick={handleCount}></Counter>
      <Suspense fallback={<p>Countries loading...</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
