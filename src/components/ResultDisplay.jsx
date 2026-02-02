const ResultDisplay = ({ result }) => {
  return (
    <div className="result">
      <p>Total Bill: ₹{result.bill.toFixed(2)}</p>
      <p>Tip: ₹{result.tipAmount.toFixed(2)}</p>
      <p>
        <strong>Total Amount: ₹{result.totalAmount.toFixed(2)}</strong>
      </p>
      <p className="per-person">
        Each person should pay ₹{result.perPerson.toFixed(2)} 🪙
      </p>
    </div>
  );
};

export default ResultDisplay;
