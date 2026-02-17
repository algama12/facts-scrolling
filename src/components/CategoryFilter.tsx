import type { Category } from '../data/facts';
import { categoryConfig } from '../data/facts';
import './CategoryFilter.css';

interface CategoryFilterProps {
  activeFilter: Category | 'all';
  onFilterChange: (filter: Category | 'all') => void;
}

export function CategoryFilter({ activeFilter, onFilterChange }: CategoryFilterProps) {
  const categories = Object.entries(categoryConfig) as [Category, typeof categoryConfig[Category]][];

  return (
    <div className="category-filter">
      <button
        className={`category-filter__btn ${activeFilter === 'all' ? 'category-filter__btn--active' : ''}`}
        onClick={() => onFilterChange('all')}
      >
        🔀 Todo
      </button>
      {categories.map(([key, config]) => (
        <button
          key={key}
          className={`category-filter__btn ${activeFilter === key ? 'category-filter__btn--active' : ''}`}
          onClick={() => onFilterChange(key)}
        >
          {config.icon} {config.label}
        </button>
      ))}
    </div>
  );
}
