import ShipmentItem from "./ShipmentItem";

export default function ShipmentList({
  shipments,
  selectedShipment,
  onSelectedShipment,
}) {
  return (
    <div className="shipment-list">
      {shipments.map((shipment) => {
        return (
          <ShipmentItem
            key={shipment.id}
            shipment={shipment}
            selectedShipment={selectedShipment}
            onSelectedShipment={onSelectedShipment}
          />
        );
      })}
    </div>
  );
}
