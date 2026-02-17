import './ProgressDots.css';

interface ProgressDotsProps {
  total: number;
  current: number;
}

export function ProgressDots({ total, current }: ProgressDotsProps) {
  // Show a window of dots around the current position
  const windowSize = 7;
  const half = Math.floor(windowSize / 2);
  let start = Math.max(0, current - half);
  const end = Math.min(total, start + windowSize);
  if (end - start < windowSize) {
    start = Math.max(0, end - windowSize);
  }

  return (
    <div className="progress-dots">
      <span className="progress-dots__counter">
        {current + 1} / {total}
      </span>
      <div className="progress-dots__track">
        {Array.from({ length: end - start }, (_, i) => {
          const index = start + i;
          const isCurrent = index === current;
          const distance = Math.abs(index - current);
          return (
            <div
              key={index}
              className={`progress-dots__dot ${isCurrent ? 'progress-dots__dot--active' : ''}`}
              style={{ opacity: isCurrent ? 1 : Math.max(0.2, 1 - distance * 0.2) }}
            />
          );
        })}
      </div>
    </div>
  );
}
