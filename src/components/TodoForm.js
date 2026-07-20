/**
 * Components / TodoForm.js
 * Yeni gorev eklemek icin form bileseni (CREATE islemi).
 */
function TodoForm({ onAdd }) {
  const [text, setText] = React.useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yeni görev ekle..."
        className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400"
      />
      <button
        type="submit"
        className="bg-rose-700 hover:bg-rose-800 text-white font-medium px-5 py-2 rounded-lg transition"
      >
        Ekle
      </button>
    </form>
  );
}
