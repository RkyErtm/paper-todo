import { useAppSelector } from "./redux/hooks";
import "./App.css";
import TodoCreate from "./components/TodoCreate";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
function App() {
  const { todos } = useAppSelector((state) => state.todo);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const remaining = todos.filter((todo) => !todo.done).length;

  return (
    <main className="notebook">
      <div className="notebook-holes" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <section className="notebook-page">
        <header className="notebook-header">
          <span className="notebook-date">{today}</span>
          <h1 className="notebook-title">Things to do</h1>
          {
            remaining > 0 && (
              <span className="notebook-count">{remaining} left</span>
            )
          }

        </header>

        <TodoCreate />
        <TodoFilter />
        <TodoList />
      </section>
    </main>
  );
}

export default App;
