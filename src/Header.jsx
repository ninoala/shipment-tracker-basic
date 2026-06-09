import packageIcon from "./assets/package-icon.png";

export default function Header() {
  return (
    <header className="header">
      <img src={packageIcon} alt="Logo" className="logo" />
      <h1>Shipment Tracker</h1>
    </header>
  );
}
