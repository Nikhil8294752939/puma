// src/components/Hero/Hero.jsx
import "./Hero.css";

export default function Hero({
  backgroundImage = "/images/neymar.jpg",
  logoText = "PUMA",
  title = "END OF\nSEASON",
  subtitle = "SALE",
  offer = "FLAT 40% OFF",
  note = "+ EXTRA 5% OFF ON ONLINE PAYMENTS",
  primaryBtn = "FOR HIM",
  secondaryBtn = "FOR HER",
}) {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* LEFT CONTENT */}
      <div className="hero-left">
        {logoText && <div className="hero-logo">{logoText}</div>}

        <h1 className="hero-title">
          {title.split("\n").map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))}
        </h1>

        {subtitle && <h2 className="hero-subtitle">{subtitle}</h2>}
      </div>

      {/* RIGHT CONTENT */}
      <div className="hero-right">
        {offer && <h2 className="hero-offer">{offer}</h2>}
        {note && <p className="hero-note">{note}</p>}

        <div className="hero-buttons">
          {primaryBtn && <button className="hero-btn">{primaryBtn}</button>}
          {secondaryBtn && (
            <button className="hero-btn">{secondaryBtn}</button>
          )}
        </div>
      </div>
    </section>
  );
}
