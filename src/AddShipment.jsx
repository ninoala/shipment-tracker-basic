import { useState } from "react";

export default function AddShipment({ onAddShipment }) {
  const [refNumber, setRefNumber] = useState("");
  const [destination, setDestination] = useState("");
  const [mode, setMode] = useState("Air");
  const [carrier, setCarrier] = useState("");
  const [status, setStatus] = useState("Picked Up");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!refNumber || !destination || !carrier || !status) return;

    const id = crypto.randomUUID();

    const newShipment = {
      id,
      reference: refNumber,
      destination,
      mode,
      carrier,
      status,
      date,
      notes,
    };

    onAddShipment(newShipment);

    setRefNumber("");
    setDestination("");
    setCarrier("");
    setMode("Air");
    setStatus("picked-up");
    setNotes("");
    setDate("June 1, 2026");
  };

  return (
    <form className="add-shipment-form" onSubmit={handleSubmit}>
      <h3>Add New Shipment</h3>

      <label htmlFor="ref-number">Reference Number</label>
      <input
        id="ref-number"
        type="text"
        value={refNumber}
        placeholder="e.g. K13985"
        onChange={(e) => setRefNumber(e.target.value)}
      />

      <label htmlFor="destination">Destination</label>
      <input
        id="destination"
        type="text"
        value={destination}
        placeholder="e.g. Colombo, Sri Lanka"
        onChange={(e) => setDestination(e.target.value)}
      />

      <label htmlFor="mode">Mode of Transport</label>
      <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="Air">Air</option>
        <option value="Ground">Ground</option>
        <option value="Ocean">Ocean</option>
      </select>

      <label htmlFor="carrier">Carrier</label>
      <input
        id="carrier"
        type="text"
        value={carrier}
        placeholder="e.g FedEx"
        onChange={(e) => setCarrier(e.target.value)}
      />

      <label htmlFor="status">Status</label>
      <select
        id="status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Picked Up">Picked Up</option>
        <option value="In Transit">In Transit</option>
        <option value="Customs">Customs</option>
        <option value="Delivered">Delivered</option>
      </select>

      <label htmlFor="date">Date</label>
      <input
        id="date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <label htmlFor="notes">Notes (optional)</label>
      <textarea
        id="notes"
        value={notes}
        placeholder="Additional notes..."
        onChange={(e) => setNotes(e.target.value)}
      ></textarea>

      <button>Add Shipment</button>
    </form>
  );
}
