import styles from './TodoPage.module.css';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';
import { useTodos } from '@/hooks/useTodos';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const hook = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.headerIcon}>
            <CheckSquare size={32} strokeWidth={2.2} />
          </span>
          <h1 className={styles.title}>My Todos</h1>
        </header>

        <main className={styles.card}>
          <TodoInput onAdd={hook.addTodo} onToggleAll={hook.toggleAll} hasItems={hook.todos.length > 0} />
          {hook.filtered.length > 0 ? (
            <TodoList
              todos={hook.filtered}
              onToggle={hook.toggleTodo}
              onDelete={hook.deleteTodo}
              onEdit={hook.editTodo}
            />
          ) : (
            <div className={styles.empty}>
              {hook.todos.length === 0
                ? 'No tasks yet. Add one above!'
                : 'No tasks match this filter.'}
            </div>
          )}
          {hook.todos.length > 0 && (
            <TodoFooter
              activeCount={hook.activeCount}
              completedCount={hook.completedCount}
              filter={hook.filter}
              onFilterChange={hook.setFilter}
              onClearCompleted={hook.clearCompleted}
            />
          )}
        </main>
      </div>
    </div>
  );
}
