import packageIcon from "./assets/package-icon.png";

export default function ShipmentDetails({ shipment, onClose }) {
  return (
    <div className="details-wrapper">
      <h3>Shipment Details</h3>
      <div className="details">
        <img src={packageIcon} />
        <div className="details-grid">
          <p>Reference Number:</p>
          <p>{shipment.reference}</p>

          <p>Carrier:</p>
          <p>{shipment.carrier}</p>

          <p>Status:</p>
          <p>{shipment.status}</p>

          <p>Date Added:</p>
          <p>
            {new Date(shipment.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          <p>Notes:</p>
          <p>{shipment.notes}</p>
        </div>
      </div>
      <button onClick={() => onClose()}>Close</button>
    </div>
  );
}
