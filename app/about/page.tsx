import Link from "next/link";

export default function About() {
  return <>
    <section className="subhero wrap"><p className="eyebrow"><span className="eyebrow-line" /> ABOUT ONPREM</p><h1>Food products.<br /><em>Logistics & delivery.</em></h1><p className="subhero-copy">Onprem Concepts Corporation is a manufacturing company that also provides logistics and delivery.</p></section>
    <section className="about-detail"><div className="wrap about-grid"><div><p className="eyebrow">WHAT WE DO</p><h2>Manufacturing<br />and moving goods.</h2></div><div className="about-text"><p>We make condiments, frozen items, and sauces for chicken, burgers, and silog items.</p><p>We serve stores, SMEs, businesses, individual customers, and online shoppers across Metro Manila, CALABARZON, Rizal, and North Luzon.</p><Link className="text-link" href="/location">Find our location <span aria-hidden="true">→</span></Link></div></div></section>
    <section className="about-cta wrap"><p>Browse products and place an order online.</p><a className="button button-dark" href="https://negosyonow.com/" target="_blank" rel="noreferrer">Order online <span aria-hidden="true">↗</span></a></section>
  </>;
}
