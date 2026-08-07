export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <div className="footer-links">
        <span>Liga Española</span> • <span>Premier League</span> • <span>Copa Libertadores</span> • <span>Champions League</span>
      </div>
      <p>&copy; {currentYear} FutbolStats - El Portal Definitivo del Fanático.</p>
    </footer>
  );
}