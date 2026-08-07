import stadiumImg from '../assets/hero-stadium.jpg';

export function HeroSection() {
  // Datos dinámicos de partidos
  const liveMatches = [
    { id: 1, home: "Real Madrid", away: "Barcelona", score: "2 - 1", time: "75'" },
    { id: 2, home: "Man. City", away: "Liverpool", score: "1 - 1", time: "42'" },
    { id: 3, home: "Boca Juniors", away: "River Plate", score: "0 - 0", time: "15'" }
  ];

  return (
    <section className="hero-container">
      <div className="hero-banner-wrapper">
        <img src={stadiumImg} alt="Estadio de fútbol" className="hero-banner-img" />
        <div className="hero-overlay">
          <h2>El Templo del Fútbol Mundial</h2>
          <p>Estadísticas, marcadores en tiempo real y la cobertura de las ligas más importantes.</p>
        </div>
      </div>

      <div className="live-scoreboard">
        <h3 className="section-subtitle">⚡ Partidos Destacados del Día</h3>
        <div className="matches-grid">
          {liveMatches.map((match) => (
            <div key={match.id} className="match-card">
              <span className="match-time">⏱️ {match.time}</span>
              <div className="match-teams">
                <span className="team-name">{match.home}</span>
                <span className="score">{match.score}</span>
                <span className="team-name">{match.away}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}