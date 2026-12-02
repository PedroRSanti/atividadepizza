import type { JSX } from "react";

interface Pizza {
  id: number;
  name: string;
  description: string;
  price: string;
  tag: string;
  emoji: string;
}

const pizzas: Pizza[] = [
  {
    id: 1,
    name: "Margherita",
    description: "Molho de tomate, mussarela fresca, manjericão e azeite.",
    price: "R$ 45,90",
    tag: "Clássica",
    emoji: "🍕",
  },
  {
    id: 2,
    name: "Pepperoni",
    description: "Molho de tomate, mussarela e fatias generosas de pepperoni.",
    price: "R$ 52,90",
    tag: "Mais pedida",
    emoji: "🌶️",
  },
  {
    id: 3,
    name: "Quatro Queijos",
    description: "Mussarela, gorgonzola, parmesão e catupiry cremoso.",
    price: "R$ 56,90",
    tag: "Premium",
    emoji: "🧀",
  },
  {
    id: 4,
    name: "Portuguesa",
    description: "Presunto, ovos, cebola, azeitona e mussarela.",
    price: "R$ 49,90",
    tag: "Tradicional",
    emoji: "🥓",
  },
  {
    id: 5,
    name: "Vegetariana",
    description: "Abobrinha, berinjela, pimentão, cebola e tomate.",
    price: "R$ 48,90",
    tag: "Veggie",
    emoji: "🥬",
  },
  {
    id: 6,
    name: "Calabresa Artesanal",
    description: "Calabresa fatiada, cebola roxa e orégano fresco.",
    price: "R$ 47,90",
    tag: "Favorita",
    emoji: "🔥",
  },
];

export default function Menu(): JSX.Element {
  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="menu-header">
          <span className="badge-text">NOSSO MENU</span>
          <h2 className="section-title">Sabores que conquistam</h2>
          <p className="text-muted menu-subtitle">
            Cada pizza é preparada na hora com ingredientes selecionados.
          </p>
        </div>

        <div className="menu-grid">
          {pizzas.map((pizza: Pizza) => (
            <article key={pizza.id} className="pizza-card">
              <div className="pizza-card-header">
                <div className="pizza-emoji-large">{pizza.emoji}</div>
                <span className="pizza-tag">{pizza.tag}</span>
              </div>
              <h3 className="pizza-name">{pizza.name}</h3>
              <p className="pizza-description">{pizza.description}</p>
              <div className="pizza-footer">
                <span className="pizza-price">{pizza.price}</span>
                <button type="button" className="btn-add">
                  Adicionar
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}