import type { JSX } from "react";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "30min", label: "Entrega rápida" },
  { value: "50+", label: "Sabores" },
  { value: "4.9★", label: "Avaliação" },
];

export default function Hero(): JSX.Element {
  return (
    <section className="hero-section">
      <div className="hero-overlay" />

      <div className="relative container hero-content">
        <span className="hero-badge">
          🔥 Massa artesanal desde 1995
        </span>

        <h1 className="hero-title">
          A pizza que
          <br />
          <span className="highlight">abraça sua alma</span>
        </h1>

        <p className="hero-subtitle">
          Ingredientes frescos, forno a lenha e receitas tradicionais italianas.
          Entrega em até 30 minutos na sua porta.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="btn-primary">
            Ver Menu Completo
          </a>
          <a href="#contato" className="btn-outline">
            Fazer Pedido
          </a>
        </div>

        <div className="hero-stats">
          {stats.map((stat: Stat) => (
            <div key={stat.label}>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}