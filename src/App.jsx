import { useState } from "react";
import BillSplitterCard from "./components/BillSplitterCard";
import ResultDisplay from "./components/ResultDisplay";
import "./App.css";

function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState("");
  const [people, setPeople] = useState("");
  const [result, setResult] = useState(null);

  const calculateBill = () => {
    if (!bill || !tip || !people || people <= 0) {
      alert("Please enter valid values");
      return;
    }

    const tipAmount = (bill * tip) / 100;
    const totalAmount = Number(bill) + tipAmount;
    const perPerson = totalAmount / people;

    setResult({
      bill: Number(bill),
      tipAmount,
      totalAmount,
      perPerson,
    });
  };

  const resetAll = () => {
    setBill("");
    setTip("");
    setPeople("");
    setResult(null);
  };

  return (
    <div className="app">
      <BillSplitterCard
        bill={bill}
        setBill={setBill}
        tip={tip}
        setTip={setTip}
        people={people}
        setPeople={setPeople}
        onCalculate={calculateBill}
        onReset={resetAll}
        result={result}
      />
    </div>
  );
}

export default App;
