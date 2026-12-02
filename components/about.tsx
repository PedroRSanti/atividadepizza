import type { JSX } from "react";

interface Milestone {
  value: string;
  label: string;
}

const milestones: Milestone[] = [
  { value: "25+", label: "Anos de tradição" },
  { value: "48h", label: "Fermentação natural" },
];

export default function About(): JSX.Element {
  return (
    <section id="sobre" className="about-section">
      <div className="container about-grid">
        <div>
          <span className="badge-text">NOSSA HISTÓRIA</span>
          <h2 className="section-title">
            Paixão por pizza
            <br />
            <span className="highlight">desde 1995</span>
          </h2>
          <p className="text-muted">
            Tudo começou com a Nonna Rosa, que trouxe da Itália sua receita
            secreta de massa fermentada naturalmente por 48 horas.
          </p>
          <p className="text-muted">
            Hoje, mais de 25 anos depois, mantemos a tradição: forno a lenha,
            ingredientes frescos e o mesmo carinho em cada pizza que sai da
            nossa cozinha.
          </p>

          <div className="milestones-grid">
            {milestones.map((item: Milestone) => (
              <div key={item.label} className="milestone-card">
                <p className="milestone-value">{item.value}</p>
                <p className="milestone-label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-image-wrapper">
          <div className="about-image-box">
            <span className="pizza-emoji">🍕</span>
          </div>
        </div>
      </div>
    </section>
  );
}