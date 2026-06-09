import Header from "./Header";
import SearchBar from "./SearchBar";
import AddShipment from "./AddShipment";
import ShipmentList from "./ShipmentList";
import Filter from "./Filter";
import ShipmentDetails from "./ShipmentDetails";
import { initialShipments } from "./data/InitialShipments";
import { useState } from "react";

export default function App() {
  const [shipments, setShipments] = useState(initialShipments);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedShipment, setSelectedShipment] = useState(null);

  const handleAddShipment = (shipment) => {
    setShipments((shipments) => [shipment, ...shipments]);
  };

  const handleFilterShipments = (filter) => {
    setFilterStatus(filter);
  };

  const handleSelectedShipment = (shipment) => {
    setSelectedShipment(shipment);
  };

  const filteredShipments =
    filterStatus === "All"
      ? shipments
      : shipments.filter((shipment) => shipment.status === filterStatus);

  const searchedShipments =
    searchQuery === ""
      ? filteredShipments
      : filteredShipments.filter(
          (shipment) =>
            shipment.reference
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            shipment.destination
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            shipment.carrier.toLowerCase().includes(searchQuery.toLowerCase())
        );

  return (
    <div className="app">
      <Header />
      <div className="wrapper">
        <div className="left-panel">
          <SearchBar searchQuery={searchQuery} onSearchQuery={setSearchQuery} />
          <Filter onFilterShipments={handleFilterShipments} />
          <ShipmentList
            shipments={searchedShipments}
            selectedShipment={selectedShipment}
            onSelectedShipment={handleSelectedShipment}
          />
        </div>
        <AddShipment onAddShipment={handleAddShipment} />
        {selectedShipment && (
          <ShipmentDetails
            shipment={selectedShipment}
            onClose={() => setSelectedShipment(null)}
          />
        )}
      </div>
    </div>
  );
}
