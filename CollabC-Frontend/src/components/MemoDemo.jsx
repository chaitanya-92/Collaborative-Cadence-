import { useState, useMemo } from "react";

export default function MemoDemo() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [count, setCount] = useState(0);

  // Sum of numbers (pretend it’s slow)
  const total = useMemo(() => {
    console.log("Calculating sum...");
    return numbers.reduce((acc, num) => acc + num, 0);
  }, [numbers]); // Only recalculate if numbers change

  return (
    <div>
      <h2>Total: {total}</h2>
      <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>
        Add Number
      </button>
      <button onClick={() => setCount(c => c + 1)}>
        Re-render ({count})
      </button>
    </div>
  );
}
