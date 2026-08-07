export function NewsSection() {
  const newsList = [
    {
      id: 1,
      tag: "Champions League",
      title: "Definidos los cruces de cuartos de final con sorpresas",
      date: "Hace 2 horas"
    },
    {
      id: 2,
      tag: "Fichajes",
      title: "La joya sudamericana que busca el Real Madrid para verano",
      date: "Hace 5 horas"
    },
    {
      id: 3,
      tag: "Táctica",
      title: "Análisis: ¿Por qué la presión alta domina el fútbol moderno?",
      date: "Hace 1 día"
    }
  ];

  return (
    <section className="news-container" id="noticias">
      <h3 className="section-subtitle">📰 Últimas Noticias</h3>
      <div className="news-grid">
        {newsList.map((item) => (
          <article key={item.id} className="news-card">
            <span className="news-tag">{item.tag}</span>
            <h4>{item.title}</h4>
            <span className="news-date">{item.date}</span>
          </article>
        ))}
      </div>
    </section>
  );
}