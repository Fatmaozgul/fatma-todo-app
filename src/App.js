/**
 * src/App.js
 * Uygulamanin kok bileseni. Ilerde birden fazla sayfa eklenecek
 * olursa yonlendirme (routing) burada yapilir.
 */
function App() {
  return <TodoPage />;
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
