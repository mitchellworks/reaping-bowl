import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-ornament left">❖</div>
      <div className="header-content">
        <h1 className="title">
          <span className="title-small">The</span>
          <span className="title-main">Coastal Conference Reaping Bowl</span>
        </h1>
        <p className="subtitle">A Tribute Selection Ceremony</p>
      </div>
      <div className="header-ornament right">❖</div>
      <div className="header-line"></div>
    </header>
  );
}

export default Header;
