import "./ProductCatalog.css";

export default function ProductCatalog() {
  return (
    <section className="product-catalog">
      <div className="product-card">
        <img src="/images/pro1.avif" alt="Velocity 4" />
        <div className="product-name">VELOCITY 4</div>
      </div>

      <div className="product-card">
        <img src="/images/pro3.avif" alt="Deviate 3" />
        <div className="product-name">DEVIATE 3</div>
      </div>

      <div className="product-card">
        <img src="/images/pro4.avif" alt="MagMax" />
        <div className="product-name">MAGMAX</div>
      </div>
    </section>
  );
}
