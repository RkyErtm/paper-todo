import { useState } from "react";
import { useAppSelector } from "./redux/hooks";
import "./App.css";
import TodoCreate from "./components/TodoCreate";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import WeekPlanner from "./components/WeekPlanner";
import PomodoroTimer from "./components/PomodoroTimer";
import DayNotice from "./components/DayNotice";
import UndoToast from "./components/UndoToast";
import { matchesDay } from "./utils/date";
function App() {
  const { todos, selectedDate } = useAppSelector((state) => state.todo);
  const [timerTodoId, setTimerTodoId] = useState<string | null>(null);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  // Follows the picked day, so it matches the counts in the filter tabs.
  const remaining = todos.filter((todo) => !todo.done && matchesDay(todo, selectedDate)).length;
  // If the task was erased while its timer was open, the timer simply disappears.
  const timerTodo = todos.find((todo) => todo.id === timerTodoId);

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

        <WeekPlanner />
        {timerTodo && (
          <PomodoroTimer key={timerTodo.id} todo={timerTodo} onClose={() => setTimerTodoId(null)} />
        )}
        <TodoCreate />
        <DayNotice />
        <TodoFilter />
        <TodoList onStartTimer={setTimerTodoId} />
      </section>

      <UndoToast />
    </main>
  );
}

export default App;
