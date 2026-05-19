import styles from './TodoFooter.module.css';
import { FilterType } from '@/types';
import clsx from 'clsx';

type TodoFooterProps = {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  onClearCompleted: () => void;
};

export default function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <footer className={styles.footer}>
      <span className={styles.count}>
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>

      <div className={styles.filters} role="group" aria-label="Filter todos">
        {filters.map((f) => (
          <button
            key={f}
            className={clsx(styles.filterBtn, filter === f && styles.active)}
            onClick={() => onFilterChange(f)}
            aria-pressed={filter === f}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <button
        className={clsx(styles.clearBtn, completedCount === 0 && styles.hidden)}
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear completed
      </button>
    </footer>
  );
}
