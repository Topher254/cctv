export default function Logo({ light = false }) {
  return (
    <span className={"logo" + (light ? " logo-light" : "")}>
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <rect width="32" height="32" fill={light ? "#fff" : "#000"} />
        <circle cx="16" cy="16" r="8.5" fill="none" stroke="#FFB000" strokeWidth="3" />
        <circle cx="16" cy="16" r="3" fill="#FFB000" />
      </svg>
      <span className="logo-word">CCTV Poa</span>
    </span>
  );
}
