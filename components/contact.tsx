"use client";

import { useState, type ChangeEvent, type FormEvent, type JSX } from "react";

interface ContactItem {
  icon: string;
  label: string;
  value: string;
}

interface OrderForm {
  nome: string;
  telefone: string;
  pedido: string;
}

const contactItems: ContactItem[] = [
  { icon: "📞", label: "Telefone", value: "(11) 99999-9999" },
  { icon: "📍", label: "Endereço", value: "Rua da Pizza, 123 - São Paulo" },
  { icon: "🕐", label: "Horário", value: "Ter-Dom: 18h às 23h" },
];

const initialForm: OrderForm = { nome: "", telefone: "", pedido: "" };

export default function Contact(): JSX.Element {
  const [form, setForm] = useState<OrderForm>(initialForm);
  const [sent, setSent] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setSent(true);
    setForm(initialForm);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contato" className="contact-section">
      <div className="container contact-grid">
        <div>
          <span className="badge-text">PEÇA AGORA</span>
          <h2 className="section-title">
            Delivery em
            <br />
            <span className="highlight">30 minutos</span>
          </h2>
          <p className="text-muted">
            Faça seu pedido pelo formulário ou entre em contato pelos nossos
            canais. Estamos prontos para te atender!
          </p>

          <div className="contact-items-list">
            {contactItems.map((item: ContactItem) => (
              <div key={item.label} className="contact-card">
                <span className="contact-icon">{item.icon}</span>
                <div>
                  <p className="contact-label-small">{item.label}</p>
                  <p className="contact-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <h3 className="form-title">Faça seu pedido</h3>

          <div className="form-group-list">
            <div className="form-field">
              <label htmlFor="nome" className="form-label">
                Nome
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                required
                value={form.nome}
                onChange={handleChange}
                className="form-input"
                placeholder="Seu nome"
              />
            </div>
            <div className="form-field">
              <label htmlFor="telefone" className="form-label">
                Telefone
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                required
                value={form.telefone}
                onChange={handleChange}
                className="form-input"
                placeholder="(11) 99999-9999"
              />
            </div>
            <div className="form-field">
              <label htmlFor="pedido" className="form-label">
                Seu pedido
              </label>
              <textarea
                id="pedido"
                name="pedido"
                required
                value={form.pedido}
                onChange={handleChange}
                rows={4}
                className="form-input form-textarea"
                placeholder="Ex: 1x Margherita + 1x Pepperoni"
              />
            </div>
            <button type="submit" className="btn-submit">
              Enviar Pedido 🍕
            </button>
            {sent && (
              <p role="status" className="status-success">
                ✓ Pedido enviado com sucesso! Entraremos em contato.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}