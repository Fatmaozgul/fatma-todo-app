/**
 * Components / TodoItem.js
 * Tek bir gorev satiri. Tamamlandi isaretleme (UPDATE),
 * metin duzenleme (UPDATE) ve silme (DELETE) islemlerini icerir.
 */
function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editText, setEditText] = React.useState(todo.title);

  function saveEdit() {
    const trimmed = editText.trim();
    if (!trimmed) return;
    onUpdate(todo.id, trimmed);
    setIsEditing(false);
  }

  return (
    <li className="flex items-center justify-between bg-white rounded-lg shadow-sm px-4 py-3 mb-2 border border-slate-100">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 accent-rose-700 cursor-pointer"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveEdit()}
            autoFocus
            className="flex-1 border border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        ) : (
          <span className={`flex-1 ${todo.done ? "line-through text-slate-400" : "text-slate-800"}`}>
            {todo.title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 ml-3">
        {isEditing ? (
          <button
            onClick={saveEdit}
            className="text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-md transition"
          >
            Kaydet
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-md transition"
          >
            Güncelle
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md transition"
        >
          Sil
        </button>
      </div>
    </li>
  );
}
