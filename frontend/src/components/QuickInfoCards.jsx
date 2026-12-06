import React from 'react';
import { Activity, Coins, ThumbsUp, Receipt } from 'lucide-react';

export default function QuickInfoCards() {
  const cards = [
    {
      title: 'Real-Time Carbon Information',
      desc: 'Know the calculated carbon footprint of products dynamically based on material emission factors.',
      icon: Activity,
      color: '#059669',
      bg: '#ecfdf5'
    },
    {
      title: 'Smart Eco-Tax',
      desc: 'Understand the environmental cost associated with packaging, factoring toxicity and PCR discounts.',
      icon: Coins,
      color: '#0d9488',
      bg: '#f0fdfa'
    },
    {
      title: 'Eco-Friendly Choices',
      desc: 'Compare products and discover greener alternatives using EcoScan environmental scores.',
      icon: ThumbsUp,
      color: '#16a34a',
      bg: '#f0fdf4'
    },
    {
      title: 'Smart Billing',
      desc: 'Get a transparent, itemized Eco Receipt detailing carbon footprint and packaging tax at checkout.',
      icon: Receipt,
      color: '#0284c7',
      bg: '#f0f9ff'
    }
  ];

  return (
    <section className="quick-info-grid">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div key={idx} className="info-card">
            <div className="info-icon-wrapper" style={{ background: card.bg, color: card.color }}>
              <IconComponent size={22} />
            </div>
            <div>
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
