// Lightweight map using OpenStreetMap + Leaflet (no API key required).
// Falls back to a simple iframe embed via OpenStreetMap if Leaflet is unavailable.

export default function MapView({ center }) {
  if (!center?.lat || !center?.lng) {
    return (
      <div className="border rounded p-3 text-center text-muted">
        Detecting your location…
      </div>
    );
  }

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${center.lng - 0.02},${center.lat - 0.02},${center.lng + 0.02},${center.lat + 0.02}&layer=mapnik&marker=${center.lat},${center.lng}`;

  return (
    <div className="border rounded overflow-hidden" style={{ height: 300 }}>
      <iframe
        title="Nearby Pharmacies Map"
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
      />
    </div>
  );
}
