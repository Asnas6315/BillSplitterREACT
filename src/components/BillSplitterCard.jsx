import OutputField from "./OutputField";
import ActionButtons from "./ActionButtons";
import ResultDisplay from "./ResultDisplay";

const BillSplitterCard = ({
  bill,
  setBill,
  tip,
  setTip,
  people,
  setPeople,
  onCalculate,
  onReset,
  result,
}) => {
  return (
    <div className="card">
      <h2 className="title">Bill Splitter 💸</h2>

      <OutputField
        label="Total Bill Amount (₹)"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />

      <OutputField
        label="Tip Percentage (%)"
        value={tip}
        onChange={(e) => setTip(e.target.value)}
      />

      <OutputField
        label="Number of People"
        value={people}
        onChange={(e) => setPeople(e.target.value)}
      />

      <ActionButtons onCalculate={onCalculate} onReset={onReset} />

      {result && <ResultDisplay result={result} />}
    </div>
  );
};

export default BillSplitterCard;
