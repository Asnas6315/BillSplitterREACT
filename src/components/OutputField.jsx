const OutputField = ({ label, value, onChange }) => {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        placeholder="Enter value"
      />
    </div>
  );
};

export default OutputField;
