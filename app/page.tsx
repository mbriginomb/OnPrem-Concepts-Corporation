import Link from "next/link";

const products = [
  { number: "01", name: "Condiments", detail: "Condiments" },
  { number: "02", name: "Frozen items", detail: "Frozen items" },
  { number: "03", name: "Sauces", detail: "For chicken, burgers & silog items" },
];

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ONPREM CONCEPTS CORPORATION</p>
          <h1>Made for good food.<br /><em>Ready for business.</em></h1>
          <p className="hero-intro">Manufacturing, logistics, and delivery for stores, businesses, and customers.</p>
          <div className="hero-actions"><a className="button button-dark" href="https://negosyonow.com/" target="_blank" rel="noreferrer">Browse & order <span aria-hidden="true">↗</span></a><Link className="text-link" href="/location">Find our location <span aria-hidden="true">→</span></Link></div>
        </div>
        <div className="hero-art" aria-label="Abstract graphic representing food and delivery">
          <div className="art-ring art-ring-one" /><div className="art-ring art-ring-two" />
          <div className="art-center"><span>O</span><small>GOOD THINGS<br />IN MOTION</small></div>
          <span className="art-note">CALAMBA</span>
          <span className="art-orbit">✳</span>
        </div>
      </section>

      <section className="product-section">
        <div className="wrap section-inner">
          <div className="section-heading"><div><p className="eyebrow">WHAT WE MAKE</p><h2>Our products</h2></div><a className="text-link" href="https://negosyonow.com/" target="_blank" rel="noreferrer">Shop online <span aria-hidden="true">↗</span></a></div>
          <div className="product-grid">{products.map((product) => <a className="product-card" href="https://negosyonow.com/" target="_blank" rel="noreferrer" key={product.number}><span className="product-number">{product.number}</span><span className="product-symbol" aria-hidden="true">{product.number === "01" ? "◌" : product.number === "02" ? "❄" : "〰"}</span><h3>{product.name}</h3><p>{product.detail}</p><span className="card-arrow" aria-hidden="true">↗</span></a>)}</div>
          <p className="catalog-note">Online checkout through NegosyoNow.</p>
        </div>
      </section>

      <section className="reach-section wrap"><div className="reach-mark" aria-hidden="true">↗</div><div><p className="eyebrow">WHERE WE DELIVER</p><h2>Across Metro Manila<br />and beyond.</h2><p className="reach-copy">Serving Metro Manila, CALABARZON, Rizal, and North Luzon.</p></div><Link className="button button-outline" href="/location">Visit our location <span aria-hidden="true">→</span></Link></section>
    </>
  );
}
