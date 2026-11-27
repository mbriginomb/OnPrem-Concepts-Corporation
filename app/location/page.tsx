const address = "258 BE Barangay, Majada Out Rd, Calamba";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function Location() {
  return <>
    <section className="subhero location-intro wrap"><p className="eyebrow"><span className="eyebrow-line" /> FIND US</p><h1>Come find<br /><em>Onprem.</em></h1><p className="subhero-copy">Our location in Calamba.</p></section>
    <section className="location-panel wrap"><div className="location-card"><p className="eyebrow">OUR ADDRESS</p><h2>{address}</h2><p className="service-title">Service area</p><p>Metro Manila · CALABARZON · Rizal · North Luzon</p><a className="button button-dark" href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a></div><div className="map-art" aria-label="Illustrative graphic with a link to the address in Google Maps"><div className="map-grid" /><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><span className="map-pin">●</span><span className="map-label">CALAMBA</span></div></section>
  </>;
}
