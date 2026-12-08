// Edit prices here (KES). Everything else in the system reads from this file.
export const CURRENCY = "KES";

// Three camera types. The plans pick the right one for each spot.
//   dome   = indoor dome, ceiling mounted
//   bullet = weatherproof outdoor bullet, night vision
//   vandal = outdoor dome that is hard to knock or spray (used outside the gate)
export const CAMERAS = {
  dome: {
    standard: { sku: "DOME-2MP", name: "2MP Indoor Dome Camera (1080p)", price: 3500 },
    hd: { sku: "DOME-5MP", name: "5MP Indoor Dome Camera (Ultra HD)", price: 5500 },
  },
  bullet: {
    standard: { sku: "BULLET-2MP", name: "2MP Weatherproof Bullet Camera, night vision (1080p)", price: 4500 },
    hd: { sku: "BULLET-5MP", name: "5MP Weatherproof Bullet Camera, night vision (Ultra HD)", price: 7000 },
  },
  vandal: {
    standard: { sku: "VDOME-2MP", name: "2MP Vandal-proof Outdoor Dome, night vision (1080p)", price: 5500 },
    hd: { sku: "VDOME-5MP", name: "5MP Vandal-proof Outdoor Dome, night vision (Ultra HD)", price: 8200 },
  },
};
export const defaultCamera = (location) => (location === "inside" ? "dome" : "bullet");

// Recorder picked by total number of cameras
export const RECORDERS = [
  { maxCameras: 4, sku: "DVR-4", name: "4-Channel DVR/NVR Recorder", price: 6500 },
  { maxCameras: 8, sku: "DVR-8", name: "8-Channel DVR/NVR Recorder", price: 10500 },
  { maxCameras: 16, sku: "DVR-16", name: "16-Channel DVR/NVR Recorder", price: 19000 },
];

// Hard disk picked by number of cameras and quality (about 2 weeks of recording)
export const DISKS = {
  standard: [
    { maxCameras: 4, sku: "HDD-1TB", name: "1TB Surveillance Hard Disk", price: 5500 },
    { maxCameras: 8, sku: "HDD-2TB", name: "2TB Surveillance Hard Disk", price: 8000 },
    { maxCameras: 16, sku: "HDD-4TB", name: "4TB Surveillance Hard Disk", price: 13000 },
  ],
  hd: [
    { maxCameras: 4, sku: "HDD-2TB", name: "2TB Surveillance Hard Disk", price: 8000 },
    { maxCameras: 8, sku: "HDD-4TB", name: "4TB Surveillance Hard Disk", price: 13000 },
    { maxCameras: 16, sku: "HDD-8TB", name: "8TB Surveillance Hard Disk", price: 24000 },
  ],
};

// Per camera extras (cable length depends on whether the spot is inside or outside)
export const CABLE = {
  inside: { sku: "CABLE-IN", name: "Cable, about 15m per camera", price: 1200 },
  outside: { sku: "CABLE-OUT", name: "Cable, about 25m per camera", price: 1800 },
};
export const POWER = { sku: "PSU", name: "Power supply and connectors", price: 600 };

export const MAX_CAMERAS_TOTAL = 16;
