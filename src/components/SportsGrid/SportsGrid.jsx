import "./SportsGrid.css";

export default function SportsGrid() {
  return (
    <section className="sports-section">
      <h2 className="sports-heading">GEAR UP FOR SPORTS</h2>

      <div className="sports-grid">
        <div className="sports-card">
          <img src="/images/sp1.jpg" alt="Running" />
          <span className="sports-label">RUNNING</span>
        </div>

        <div className="sports-card">
          <img src="/images/sp2.jpg" alt="Football" />
          <span className="sports-label">FOOTBALL</span>
        </div>

        <div className="sports-card">
          <img src="/images/sp3.jpg" alt="Training" />
          <span className="sports-label">TRAINING</span>
        </div>

        <div className="sports-card">
          <img src="/images/sp4.jpg" alt="Studio" />
          <span className="sports-label">STUDIO</span>
        </div>

        <div className="sports-card">
          <img src="/images/sp5.jpg" alt="Basketball" />
          <span className="sports-label">BASKETBALL</span>
        </div>
      </div>
    </section>
  );
}
