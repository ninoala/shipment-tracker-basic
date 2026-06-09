import packageIcon from "./assets/package-icon.png";
import orangeTruck from "./assets/orange-truck.png";
import bluePlane from "./assets/blue-plane.png";
import purpleShip from "./assets/purple-ship.png";

export default function ShipmentItem({ shipment, onSelectedShipment }) {
  return (
    <div className="shipment-item">
      <img
        src={
          shipment.mode === "Air"
            ? bluePlane
            : shipment.mode === "Ground"
            ? orangeTruck
            : purpleShip
        }
      />

      <div>
        <h4>{shipment.reference}</h4>
        <p>{shipment.destination}</p>
        <p>{shipment.carrier}</p>
      </div>

      <div>
        <p
          className={`status status-${shipment.status
            .toLowerCase()
            .replace(" ", "-")}`}
        >
          {shipment.status}
        </p>
        <p>
          {new Date(shipment.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      <button
        className="details-button"
        onClick={() => onSelectedShipment(shipment)}
      >
        View Details
      </button>
    </div>
  );
}
