export default function Filter({ onFilterShipments }) {
  const buttons = [
    { label: "All", color: "#7097dc", background: "#ecf2fb" },
    { label: "Picked Up", color: "#1c3e6b", background: "#e9edf1" },
    { label: "In Transit", color: "#0027b9", background: "#edf3fb" },
    { label: "Customs", color: "#c56f07", background: "#fef7eb" },
    { label: "Delivered", color: "#68b084", background: "#f1f8f3" },
  ];

  return (
    <div className="filter-bar">
      {buttons.map((button) => (
        <button
          style={{ color: button.color, backgroundColor: button.background }}
          key={button}
          onClick={() => onFilterShipments(button.label)}
          className="filter-button"
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}
