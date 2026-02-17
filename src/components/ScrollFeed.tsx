import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { facts } from '../data/facts';
import type { Category } from '../data/facts';
import { FactCard } from './FactCard';
import { CategoryFilter } from './CategoryFilter';
import { ProgressDots } from './ProgressDots';
import './ScrollFeed.css';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function ScrollFeed() {
  const [activeFilter, setActiveFilter] = useState<Category | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredFacts = useMemo(() => {
    const filtered = activeFilter === 'all'
      ? facts
      : facts.filter((f) => f.category === activeFilter);
    return shuffleArray(filtered);
  }, [activeFilter]);

  const handleFilterChange = useCallback((filter: Category | 'all') => {
    setActiveFilter(filter);
    setCurrentIndex(0);
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const cardHeight = container.clientHeight;
      const index = Math.round(scrollTop / cardHeight);
      setCurrentIndex(Math.min(index, filteredFacts.length - 1));
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [filteredFacts.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const container = containerRef.current;
      if (!container) return;

      if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        const next = Math.min(currentIndex + 1, filteredFacts.length - 1);
        container.scrollTo({ top: next * container.clientHeight, behavior: 'smooth' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = Math.max(currentIndex - 1, 0);
        container.scrollTo({ top: prev * container.clientHeight, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, filteredFacts.length]);

  return (
    <div className="scroll-feed">
      <CategoryFilter activeFilter={activeFilter} onFilterChange={handleFilterChange} />
      <ProgressDots total={filteredFacts.length} current={currentIndex} />

      <div className="scroll-feed__container" ref={containerRef}>
        {filteredFacts.map((fact, index) => (
          <FactCard
            key={fact.id}
            fact={fact}
            isActive={index === currentIndex}
          />
        ))}
      </div>
    </div>
  );
}
