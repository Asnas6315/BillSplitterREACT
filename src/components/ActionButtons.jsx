const ActionButtons = ({ onCalculate, onReset }) => {
  return (
    <div className="button-group">
      <button className="calculate-btn" onClick={onCalculate}>
        Calculate
      </button>
      <button className="reset-btn" onClick={onReset}>
        Reset
      </button>
    </div>
  );
};

export default ActionButtons;
