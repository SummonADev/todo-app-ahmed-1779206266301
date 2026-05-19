import { useState, useRef } from 'react';
import { Todo } from '@/types';
import styles from './TodoItem.module.css';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  function startEdit(): void {
    setEditValue(todo.text);
    setEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  }

  function commitEdit(): void {
    onEdit(todo.id, editValue);
    setEditing(false);
  }

  function cancelEdit(): void {
    setEditValue(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={styles.checkbox}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <span className={clsx(styles.checkCircle, todo.completed && styles.checkCircleActive)}>
          {todo.completed && <Check size={13} strokeWidth={3} />}
        </span>
      </button>

      {editing ? (
        <div className={styles.editArea}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit todo"
          />
          <button className={clsx(styles.iconBtn, styles.saveBtn)} onClick={commitEdit} aria-label="Save">
            <Check size={16} strokeWidth={2.5} />
          </button>
          <button className={clsx(styles.iconBtn, styles.cancelBtn)} onClick={cancelEdit} aria-label="Cancel">
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <span
          className={styles.text}
          onDoubleClick={startEdit}
          title="Double-click to edit"
        >
          {todo.text}
        </span>
      )}

      {!editing && (
        <div className={styles.actions}>
          <button
            className={clsx(styles.iconBtn, styles.editBtn)}
            onClick={startEdit}
            aria-label="Edit todo"
          >
            <Pencil size={15} />
          </button>
          <button
            className={clsx(styles.iconBtn, styles.deleteBtn)}
            onClick={() => onDelete(todo.id)}
            aria-label="Delete todo"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )}
    </li>
  );
}
