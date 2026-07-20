/**
 * Pages / TodoPage.js
 * Uygulamanin tek sayfasi. State yonetimi ve LocalStorage
 * okuma/yazma islemleri burada yapilir; bilesenler (Components)
 * bu sayfa tarafindan bir araya getirilir.
 */
function TodoPage() {
  const [todos, setTodos] = React.useState([]);

  // Listeleme (Read) - sayfa acilirken localStorage'dan yukle
  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // Her degisiklikte localStorage'a yaz
  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Ekle (Create)
  function addTodo(title) {
    const newTodo = {
      id: Date.now(),
      title,
      done: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  // Guncelle (Update) - metni degistir
  function updateTodo(id, newTitle) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
  }

  // Guncelle (Update) - tamamlandi durumu
  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  // Sil (Delete)
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <Header />
      <div className="bg-white/60 backdrop-blur rounded-2xl shadow-lg p-6">
        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onUpdate={updateTodo} />
        <Footer total={todos.length} doneCount={doneCount} />
      </div>
      <p className="text-center text-xs text-slate-400 mt-6">
        Fatma Ozgul Alkan — React CRUD Projesi
      </p>
    </div>
  );
}
