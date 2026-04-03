export default function CategoryCards({ items = [], onSelect }) {
  return (
    <div className="sm-grid sm-grid--3">
      {items.map((item) => (
        <button key={item.id} type="button" className="sm-card" onClick={() => onSelect?.(item)}>
          <h3>{item.name}</h3>
          <p>{item.classes} classes</p>
          <p>{item.sections} sections</p>
          <strong>{item.enrolled} enrolled</strong>
        </button>
      ))}
    </div>
  );
}
