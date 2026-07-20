/**
 * Components / TodoList.js
 * Gorev listesini ekrana basar (READ / Listeleme islemi).
 */
function TodoList({ todos, onToggle, onDelete, onUpdate }) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-slate-400 italic py-10">
        Henüz görev yok. Yukarıdan bir tane ekleyebilirsin.
      </p>
    );
  }
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
