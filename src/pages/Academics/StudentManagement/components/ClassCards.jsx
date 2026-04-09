import Button from "../../../../components/Form/Button";

export default function ClassCards({ title, items = [], onSelect, onBack }) {
  return (
    <div>
      <div className="sm-panel-header">
        <Button variant="outlined" colorType="primary" onClick={onBack}>
          ← Back
        </Button>
        <h3>{title} Classes</h3>
      </div>
      <div className="sm-grid sm-grid--3">
        {items.map((item) => (
          <button key={item.id} type="button" className="sm-card" onClick={() => onSelect?.(item)}>
            <h4>{item.name}</h4>
            <p>Sections: {item.sections}</p>
            <p>Capacity: {item.capacity}</p>
            <strong>Enrolled: {item.enrolled}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
