import './style.scss';

export default function EditableField({
  value,
  onChange,
  enabled = false,
  type = 'text',
  options = [],
  className = '',
  id,
}) {
  if (!enabled) {
    return <span className={`editable-field__display ${className}`}>{value}</span>;
  }

  if (type === 'select' && options.length > 0) {
    return (
      <div className={`editable-field__wrapper ${className}`}>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="editable-field__select"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === 'textarea') {
    return (
      <div className={`editable-field__wrapper ${className}`}>
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="editable-field__textarea"
          rows={3}
        />
      </div>
    );
  }

  return (
    <div className={`editable-field__wrapper ${className}`}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="editable-field__input"
      />
    </div>
  );
}

