export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="vit-logo">
          VIT
        </div>

        <div className="college-info">
          <h2>Vishwakarma Institute of Technology</h2>
          <p>Pune, Maharashtra</p>
        </div>
      </div>

      <div className="department">
        <span>Department of</span>
        <strong>Computer Engineering</strong>
      </div>
    </header>
  );
}