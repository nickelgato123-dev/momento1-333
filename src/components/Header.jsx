import reactLogo from '../assets/react.svg';

export function Header() {
  const appName = "FutbolStats";
  const navLinks = [
    { name: "Inicio", link: "#inicio" },
    { name: "Partidos", link: "#partidos" },
    { name: "Noticias", link: "#noticias" },
    { name: "Tabla", link: "#tabla" }
  ];

  return (
    <header className="main-header">
      <div className="logo-container">
        <img src={reactLogo} alt="Logo FutbolStats" className="brand-logo" />
        <span className="brand-title">{appName} <span className="live-badge">EN VIVO</span></span>
      </div>
      <nav>
        <ul className="nav-list">
          {navLinks.map((item, index) => (
            <li key={index} className="nav-item">
              <a href={item.link}>{item.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}