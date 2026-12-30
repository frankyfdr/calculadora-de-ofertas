function Input({
  id,
  label,
  value,
  onChange,
  type = 'number',
  min = 0,
  step = 'any',
}) {
  return (
    <div className="campo">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        min={min}
        step={step}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default Input;
