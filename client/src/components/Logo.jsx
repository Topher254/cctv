
import logo from "../assets/logo.png";

export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center shrink-0">
      <img
        src={logo}
        alt="CCTV Poa"
        style={{
          width: "150px",
          height: "auto",
          maxWidth: "150px",
          display: "block",
          objectFit: "contain",
        }}
        className={light ? "brightness-0 invert" : ""}
      />
    </span>
  );
}
