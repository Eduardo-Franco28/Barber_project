export function Brand({ compact = false }) {
  if (compact) {
    return <span className="topbar__brand">Agenda Barber</span>;
  }
  return (
    <div className="brand">
      <div className="brand__name">Agenda Barber</div>
      <div className="brand__sub">Barbearia</div>
    </div>
  );
}
