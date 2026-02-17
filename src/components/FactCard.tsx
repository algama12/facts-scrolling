import type { Fact } from '../data/facts';
import { categoryConfig } from '../data/facts';
import './FactCard.css';

interface FactCardProps {
  fact: Fact;
  isActive: boolean;
}

export function FactCard({ fact, isActive }: FactCardProps) {
  const config = categoryConfig[fact.category];

  return (
    <div
      className={`fact-card ${isActive ? 'fact-card--active' : ''}`}
      style={{ background: config.gradient }}
    >
      <div className="fact-card__badge">
        <span className="fact-card__icon">{config.icon}</span>
        <span className="fact-card__category">{config.label}</span>
      </div>

      <div className="fact-card__content">
        <h2 className="fact-card__title">{fact.title}</h2>
        <p className="fact-card__text">{fact.content}</p>
        {fact.source && (
          <span className="fact-card__source">— {fact.source}</span>
        )}
      </div>

      <div className="fact-card__hint">
        <span className="fact-card__swipe-icon">↑</span>
        <span>Swipe para más</span>
      </div>
    </div>
  );
}
